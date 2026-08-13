package com.rex.controller;

import com.rex.dto.RecommendationRequest;
import com.rex.dto.RecommendationResponse;
import com.rex.service.RecommendationService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    @GetMapping
    public List<RecommendationResponse> list() {
        return recommendationService.findAllForCurrentUser();
    }

    @GetMapping("/{id}")
    public RecommendationResponse get(@PathVariable UUID id) {
        return recommendationService.findByIdForCurrentUser(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public RecommendationResponse create(@Valid @RequestBody RecommendationRequest request) {
        return recommendationService.create(request);
    }

    @PutMapping("/{id}")
    public RecommendationResponse update(
            @PathVariable UUID id,
            @Valid @RequestBody RecommendationRequest request) {
        return recommendationService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable UUID id) {
        recommendationService.delete(id);
    }
}
