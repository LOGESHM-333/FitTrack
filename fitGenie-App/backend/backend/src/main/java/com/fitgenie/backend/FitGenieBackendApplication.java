package com.fitgenie.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EnableJpaRepositories("com.fitgenie.backend.repository")
public class FitGenieBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(FitGenieBackendApplication.class, args);
    }
}