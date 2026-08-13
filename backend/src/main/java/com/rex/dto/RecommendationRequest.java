package com.rex.dto;

import com.rex.model.RecommendationType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record RecommendationRequest(
        @NotBlank @Size(max = 255) String title,
        @NotNull RecommendationType type,
        @Size(max = 255) String creator,
        @Size(max = 2000) String notes
) {
}
