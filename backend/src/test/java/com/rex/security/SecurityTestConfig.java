package com.rex.security;

import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtException;

@TestConfiguration
@Import(SecurityTestConfig.JwtDecoderConfig.class)
public class SecurityTestConfig {

    static class JwtDecoderConfig {

        @Bean
        JwtDecoder jwtDecoder() {
            return token -> {
                throw new JwtException("Use spring-security-test jwt() post-processor in tests");
            };
        }
    }
}
