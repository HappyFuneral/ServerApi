package org.justice;

import org.justice.repository.GroupRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EnableJpaRepositories
@EntityScan(basePackages = "org.justice.model")
public class DockerApiApplication {


    public static void main(String[] args) {
        SpringApplication.run(DockerApiApplication.class, args);
    }

}
