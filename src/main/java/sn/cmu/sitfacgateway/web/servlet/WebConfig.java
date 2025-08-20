package sn.cmu.sitfacgateway.web.servlet;
import javax.servlet.http.HttpServlet;
import org.springframework.boot.web.servlet.ServletRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
 

@Configuration
public class WebConfig {
   
   @Bean	
   public ServletRegistrationBean<HttpServlet> factureIndividuelViaSibioServletServlet() {
	   ServletRegistrationBean<HttpServlet> servRegBean = new ServletRegistrationBean<>();
	   servRegBean.setServlet(new FactureIndividuelViaSibioServlet());
	   servRegBean.addUrlMappings("/factureIndividuelServlet/*");
	   servRegBean.setLoadOnStartup(1);
	   return servRegBean;
   }   
} 