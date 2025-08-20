package sn.cmu.sitfacgateway.service.dto;

import java.io.Serializable;
 
 

/**
 * A DTO representing a user, with his authorities.
 */
public class UserInfosSibioDTO implements Serializable{

    private Long idUser;
  
    private String firstName;
 
    private String lastName;
 
    private String email;  

    private Long idStructure;  
 
    private String libelletructure;

    private Long idTypeStructure;
  
    private String libelleTypeStructure;
   
    private Long idRoleMetier;
 
    private String libelleRoleMetier;
  
    private String application;

    public UserInfosSibioDTO() {
         
    }

    public Long getIdUser() {
        return idUser;
    }

    public void setIdUser(Long idUser) {
        this.idUser = idUser;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Long getIdStructure() {
        return idStructure;
    }

    public void setIdStructure(Long idStructure) {
        this.idStructure = idStructure;
    }

    public String getLibelletructure() {
        return libelletructure;
    }

    public void setLibelletructure(String libelletructure) {
        this.libelletructure = libelletructure;
    }

    public Long getIdTypeStructure() {
        return idTypeStructure;
    }

    public void setIdTypeStructure(Long idTypeStructure) {
        this.idTypeStructure = idTypeStructure;
    }

    public String getLibelleTypeStructure() {
        return libelleTypeStructure;
    }

    public void setLibelleTypeStructure(String libelleTypeStructure) {
        this.libelleTypeStructure = libelleTypeStructure;
    }

    public Long getIdRoleMetier() {
        return idRoleMetier;
    }

    public void setIdRoleMetier(Long idRoleMetier) {
        this.idRoleMetier = idRoleMetier;
    }

    public String getLibelleRoleMetier() {
        return libelleRoleMetier;
    }

    public void setLibelleRoleMetier(String libelleRoleMetier) {
        this.libelleRoleMetier = libelleRoleMetier;
    }

    @Override
    public String toString() {
        return "{idUser:" + idUser +
               ", lastName:" + lastName + 
               ", email :" + email +
               ", firstName:" + firstName +              
               ", idStructure:" + idStructure +
               ", libelletructure:" + libelletructure + 
               ", idTypeStructure:" + idTypeStructure + 
               ", libelleTypeStructure:" + libelleTypeStructure + 
               ", idRoleMetier:" + idRoleMetier +
               ", libelleRoleMetier:" + libelleRoleMetier + 
               "}";
    }

    public String getApplication() {
        return application;
    }

    public void setApplication(String application) {
        this.application = application;
    }
   
  
   
    
}
