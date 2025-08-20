package sn.cmu.sitfacgateway.config;

import java.io.FileReader;

import org.apache.maven.model.Model;
import org.apache.maven.model.io.xpp3.MavenXpp3Reader;
import org.springframework.boot.context.properties.ConfigurationProperties;

/**
 * Properties specific to Sitfacgateway.
 * <p>
 * Properties are configured in the application.yml file. See
 * {@link io.github.jhipster.config.JHipsterProperties} for a good example.
 */
@ConfigurationProperties(prefix = "application", ignoreUnknownFields = false)
public class ApplicationProperties {
    private String restUrlAdmin;

    public String getProjectVersion() {
        MavenXpp3Reader reader = new MavenXpp3Reader();
        String version = "";
        try {
            Model model = reader.read(new FileReader("pom.xml"));
            version = model.getVersion();
        } catch (Exception e) {
            // TODO: handle exception
            System.out.println(" --------------------------------" + e.getMessage());
        }
        return version;
    }

    public String getRestUrlAdmin() {
        return restUrlAdmin;
    }

    public void setRestUrlAdmin(String restUrlAdmin) {
        this.restUrlAdmin = restUrlAdmin;
    }

}
