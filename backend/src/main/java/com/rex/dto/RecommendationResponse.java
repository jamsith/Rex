package com.rex.dto;

import com.rex.model.Recommendation;
import com.rex.model.RecommendationType;
import java.time.Instant;
import java.util.UUID;

public record RecommendationResponse(
        UUID id,
        String title,
        RecommendationType type,
        String creator,
        String notes,
        Instant createdAt,
        Instant updatedAt
) {

    public static RecommendationResponse from(Recommendation recommendation) {
        return new RecommendationResponse(
                recommendation.getId(),
                recommendation.getTitle(),
                recommendation.getType(),
                recommendation.getCreator(),
                recommendation.getNotes(),
                recommendation.getCreatedAt(),
                recommendation.getUpdatedAt()
        );
    }
}
