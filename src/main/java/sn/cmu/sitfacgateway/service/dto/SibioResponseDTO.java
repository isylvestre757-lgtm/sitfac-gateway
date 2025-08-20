package sn.cmu.sitfacgateway.service.dto;

import java.io.Serializable;
 
 

/**
 * A DTO representing a user, with his authorities.
 */
public class SibioResponseDTO implements Serializable{
  
    private String returnCode ;
 
    private String returnMsgSystem ;
 
    private String returnMsgUser ;  
 

    public SibioResponseDTO() {         
    }

    

    public String getReturnCode() {
        return returnCode;
    }

    public void setReturnCode(String returnCode) {
        this.returnCode = returnCode;
    }

    public String getReturnMsgSystem() {
        return returnMsgSystem;
    }

    public void setReturnMsgSystem(String returnMsgSystem) {
        this.returnMsgSystem = returnMsgSystem;
    }

    public String getReturnMsgUser() {
        return returnMsgUser;
    }

    public void setReturnMsgUser(String returnMsgUser) {
        this.returnMsgUser = returnMsgUser;
    }

    public SibioResponseDTO(String returnCode, String returnMsgSystem, String returnMsgUser) {
        this.returnCode = returnCode;
        this.returnMsgSystem = returnMsgSystem;
        this.returnMsgUser = returnMsgUser;
    }
    

     
 
    
}
