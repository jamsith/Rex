package com.rex.security;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.rex.AbstractIntegrationTest;
import com.rex.model.Recommendation;
import com.rex.model.RecommendationType;
import com.rex.repository.RecommendationRepository;
import com.rex.security.SecurityTestConfig;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

@AutoConfigureMockMvc
@TestPropertySource(properties = "rex.security.enabled=true")
@Import(SecurityTestConfig.class)
class SecurityIntegrationTest extends AbstractIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private RecommendationRepository recommendationRepository;

    @BeforeEach
    void setUp() {
        recommendationRepository.deleteAll();
    }

    @Test
    void unauthenticatedRequestsAreRejected() throws Exception {
        mockMvc.perform(get("/api/recommendations"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void jwtSubjectScopesRecommendations() throws Exception {
        Recommendation recommendation = new Recommendation();
        recommendation.setUserId("jwt-user");
        recommendation.setTitle("Parable of the Sower");
        recommendation.setType(RecommendationType.BOOK);
        recommendationRepository.save(recommendation);

        mockMvc.perform(get("/api/recommendations").with(jwt().jwt(token -> token.subject("jwt-user"))))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/recommendations").with(jwt().jwt(token -> token.subject("other-user"))))
                .andExpect(status().isOk())
                .andExpect(result -> assertThat(result.getResponse().getContentAsString()).isEqualTo("[]"));
    }
}
