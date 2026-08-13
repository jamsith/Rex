package com.rex.repository;

import static org.assertj.core.api.Assertions.assertThat;

import com.rex.AbstractIntegrationTest;
import com.rex.model.Recommendation;
import com.rex.model.RecommendationType;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

class RecommendationRepositoryTest extends AbstractIntegrationTest {

    @Autowired
    private RecommendationRepository recommendationRepository;

    @BeforeEach
    void setUp() {
        recommendationRepository.deleteAll();
    }

    @Test
    void findByUserIdOrderByCreatedAtDesc_returnsOnlyMatchingUser() {
        save("user-1", "Blade Runner", RecommendationType.MOVIE);
        save("user-2", "Kind of Blue", RecommendationType.MUSIC);

        assertThat(recommendationRepository.findByUserIdOrderByCreatedAtDesc("user-1"))
                .extracting(Recommendation::getTitle)
                .containsExactly("Blade Runner");
    }

    @Test
    void findByIdAndUserId_returnsItemWhenOwned() {
        Recommendation recommendation = save("user-1", "Dune", RecommendationType.BOOK);

        Optional<Recommendation> found =
                recommendationRepository.findByIdAndUserId(recommendation.getId(), "user-1");

        assertThat(found).isPresent();
        assertThat(found.get().getTitle()).isEqualTo("Dune");
    }

    private Recommendation save(String userId, String title, RecommendationType type) {
        Recommendation recommendation = new Recommendation();
        recommendation.setUserId(userId);
        recommendation.setTitle(title);
        recommendation.setType(type);
        return recommendationRepository.save(recommendation);
    }
}
