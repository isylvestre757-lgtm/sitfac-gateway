pipeline {
    agent any
    tools {
       
        jdk 'openjdk-8'
    }
    stages {
                stage ('checkout') {
                    steps {
                        checkout scm
                    }
                }

                stage ('Show version JAVA') {
                    steps {  
                            sh "java -version"
                        }
                
                }
 
                stage('clean') {
                     steps { 
                        sh "chmod +x mvnw"
                        sh "./mvnw clean"
                     }
                }

               /* stage('install tools') {
                     steps { 
                        sh "./mvnw com.github.eirslett:frontend-maven-plugin:install-node-and-npm -DnodeVersion=v10.14.1 -DnpmVersion=6.4.1"
                     }
                }
                
                stage('npm install') {
                     steps { 
                        sh "./mvnw com.github.eirslett:frontend-maven-plugin:npm"
                     }
                }*/

                
                stage('packaging') {
                     steps { 
                        sh "./mvnw verify -Pprod -DskipTests"
                        archiveArtifacts artifacts: '**/target/*.war', fingerprint: true
                     }
                 }


                stage('Deploy') {
                       steps { 
                            sh "cp /var/lib/jenkins/workspace/sitfac-gateway/target/sitfacgateway-1.1.4.war /home/srvgestamo/script/sitfacgateway"   
                            
                            /* sh "cd /home/srvgestamo/script/sitfacgateway && ./restart_sitfacgateway.sh" */

                       }
                    
                    
                }

           }
}

 
