package com.rex.service;

import com.rex.dto.RecommendationRequest;
import com.rex.dto.RecommendationResponse;
import com.rex.exception.ResourceNotFoundException;
import com.rex.model.Recommendation;
import com.rex.repository.RecommendationRepository;
import com.rex.security.CurrentUserService;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class RecommendationService {

    private final RecommendationRepository recommendationRepository;
    private final CurrentUserService currentUserService;

    public RecommendationService(
            RecommendationRepository recommendationRepository,
            CurrentUserService currentUserService) {
        this.recommendationRepository = recommendationRepository;
        this.currentUserService = currentUserService;
    }

    @Transactional(readOnly = true)
    public List<RecommendationResponse> findAllForCurrentUser() {
        String userId = currentUserService.getCurrentUserId();
        return recommendationRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(RecommendationResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public RecommendationResponse findByIdForCurrentUser(UUID id) {
        String userId = currentUserService.getCurrentUserId();
        return recommendationRepository.findByIdAndUserId(id, userId)
                .map(RecommendationResponse::from)
                .orElseThrow(() -> new ResourceNotFoundException("Recommendation not found"));
    }

    public RecommendationResponse create(RecommendationRequest request) {
        Recommendation recommendation = new Recommendation();
        recommendation.setUserId(currentUserService.getCurrentUserId());
        applyRequest(recommendation, request);
        return RecommendationResponse.from(recommendationRepository.save(recommendation));
    }

    public RecommendationResponse update(UUID id, RecommendationRequest request) {
        String userId = currentUserService.getCurrentUserId();
        Recommendation recommendation = recommendationRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Recommendation not found"));
        applyRequest(recommendation, request);
        return RecommendationResponse.from(recommendationRepository.save(recommendation));
    }

    public void delete(UUID id) {
        String userId = currentUserService.getCurrentUserId();
        if (!recommendationRepository.existsByIdAndUserId(id, userId)) {
            throw new ResourceNotFoundException("Recommendation not found");
        }
        recommendationRepository.deleteById(id);
    }

    private void applyRequest(Recommendation recommendation, RecommendationRequest request) {
        recommendation.setTitle(request.title());
        recommendation.setType(request.type());
        recommendation.setCreator(request.creator());
        recommendation.setNotes(request.notes());
    }
}
