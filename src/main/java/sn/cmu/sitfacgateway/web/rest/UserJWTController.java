package sn.cmu.sitfacgateway.web.rest;

import sn.cmu.sitfacgateway.config.ApplicationProperties;
import sn.cmu.sitfacgateway.security.UserNotActivatedException;
import sn.cmu.sitfacgateway.security.jwt.JWTFilter;
import sn.cmu.sitfacgateway.security.jwt.TokenProvider;
import sn.cmu.sitfacgateway.service.dto.SibioResponseDTO;
import sn.cmu.sitfacgateway.service.dto.UserInfosSibioDTO;
import sn.cmu.sitfacgateway.web.rest.vm.LoginVM;
import sn.cmu.sitfacgateway.web.rest.vm.SibioVM;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.configurationprocessor.json.JSONException;
import org.springframework.boot.configurationprocessor.json.JSONObject;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.io.InputStream;

import javax.validation.Valid;

/**
 * Controller to authenticate users.
 */
@RestController
@RequestMapping("/api")
public class UserJWTController {

    private final TokenProvider tokenProvider;

    private final AuthenticationManager authenticationManager;

    // private static final String REST_URI_ADMIN = "http://localhost:8081/api/";

    @Autowired
    ApplicationProperties applicationProperties;

    public UserJWTController(TokenProvider tokenProvider, AuthenticationManager authenticationManager) {
        this.tokenProvider = tokenProvider;
        this.authenticationManager = authenticationManager;
    }

    @PostMapping("/authenticate")
    public ResponseEntity<JWTToken> authorize(@Valid @RequestBody LoginVM loginVM) {

        UsernamePasswordAuthenticationToken authenticationToken = new UsernamePasswordAuthenticationToken(
                loginVM.getUsername(), loginVM.getPassword());

        Authentication authentication = this.authenticationManager.authenticate(authenticationToken);
        SecurityContextHolder.getContext().setAuthentication(authentication);
        boolean rememberMe = (loginVM.isRememberMe() == null) ? false : loginVM.isRememberMe();
        String jwt = tokenProvider.createToken(authentication, rememberMe);
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.add(JWTFilter.AUTHORIZATION_HEADER, "Bearer " + jwt);
        return new ResponseEntity<>(new JWTToken(jwt), httpHeaders, HttpStatus.OK);
    }

    /**
     * Object to return as body in JWT Authentication.
     */
    static class JWTToken {

        private String idToken;

        JWTToken(String idToken) {
            this.idToken = idToken;
        }

        @JsonProperty("id_token")
        String getIdToken() {
            return idToken;
        }

        void setIdToken(String idToken) {
            this.idToken = idToken;
        }
    }

    @PostMapping("/sibiosession")
    public ResponseEntity<SibioResponseDTO> sibioAuthorize(@Valid @RequestBody SibioVM sibioVM) {

        String returnCode = "";
        String returnMsgSystem = "";
        String returnMsgUser = "";

        UsernamePasswordAuthenticationToken authenticationToken = new UsernamePasswordAuthenticationToken(
                sibioVM.getUsername(), sibioVM.getPassword());
        HttpHeaders httpHeaders = new HttpHeaders();
        String jwt = "";
        try {
            System.out.println(" !!!!!!!!!!!!!!!!! ");
            Authentication authentication = this.authenticationManager.authenticate(authenticationToken);
            SecurityContextHolder.getContext().setAuthentication(authentication);
            boolean rememberMe = (sibioVM.isRememberMe() == null) ? false : sibioVM.isRememberMe();
            jwt = tokenProvider.createToken(authentication, rememberMe);
            httpHeaders.add(JWTFilter.AUTHORIZATION_HEADER, "Bearer " + jwt);

            // RECUPERER LES STRUCTURES CORRESPONDANTES
            RestTemplate restTemplate = new RestTemplate();
            HttpEntity<UserInfosSibioDTO> requestEntity = new HttpEntity<>(httpHeaders);
            System.out.println(" ::::::::::: " + httpHeaders);
            ResponseEntity<UserInfosSibioDTO> responseUserInfos = restTemplate.exchange(
                    this.applicationProperties.getRestUrlAdmin() + "/api/affectations/sibiouserinfos?username="
                            + sibioVM.getUsername(),
                    HttpMethod.GET, requestEntity, UserInfosSibioDTO.class);
            UserInfosSibioDTO userInfosSibioDTO = responseUserInfos.getBody();
            String application = userInfosSibioDTO.getApplication();
            System.out.println(application + "   /////////////////////");
            if (application.equalsIgnoreCase("SITFAC")) {
                JSONObject jObject = new JSONObject();
                jObject.put("userInfosSibio", userInfosSibioDTO.toString());
                jObject.put("token", jwt);
                returnCode = "0";
                returnMsgSystem = jObject.toString();
                returnMsgUser = "";
            } else {
                returnCode = "105";
                returnMsgSystem = "User not allowed";
                returnMsgUser = "Utilisateur non autorisé à utiliser le SIBIO";
            }

        } catch (JSONException e) {
            System.out.println("------============JSONExceptionJSONException=======----------" + e.getMessage());
        } catch (UserNotActivatedException e) {

            System.out.println("------===================----------" + e.getMessage());
            returnCode = "102";
            returnMsgSystem = "User disabled";
            returnMsgUser = "Compte utilisateur désactivé";
        } catch (BadCredentialsException exception) {
            // this exception was not expected, so re-throw it
            // throw e;
            System.out.println("---------+++++++++-----------------" + exception.getMessage());
            returnCode = "100";
            returnMsgSystem = "Login/password incorrect";
            returnMsgUser = "Login/mot de passe incorrect";

        }

        if (sibioVM.getDeviceId() == null || sibioVM.getDeviceId().equalsIgnoreCase("00")) {
            returnCode = "104";
            returnMsgSystem = "Equipement désactivé";
            returnMsgUser = "L’équipement n’est pas enregistré dans le système";
        }

        if (sibioVM.getDeviceMac() == null || sibioVM.getDeviceMac().equalsIgnoreCase("0000")) {
            returnCode = "103";
            returnMsgSystem = "Equipement inconnu";
            returnMsgUser = "L’équipement n’est pas enregistré dans le système";
        }

        return new ResponseEntity<>(new SibioResponseDTO(returnCode, returnMsgSystem, returnMsgUser), httpHeaders,
                HttpStatus.OK);
    }

    /**
     * Object to return as body in JWT Authentication.
     */
    static class ObjectPomXml {

        private String version;

        public String getVersion() {
            return version;
        }

        public void setVersion(String version) {
            this.version = version;
        }

        public ObjectPomXml(String version) {
            this.version = version;
        }

    }

    @GetMapping("/version")
    public ResponseEntity<ObjectPomXml> getProjectVersion() {

        return new ResponseEntity<>(new ObjectPomXml(this.applicationProperties.getProjectVersion()), HttpStatus.OK);

    }
}
