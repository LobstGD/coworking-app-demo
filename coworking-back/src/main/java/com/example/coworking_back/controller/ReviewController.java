package com.example.coworking_back.controller;

import com.example.coworking_back.dto.ReviewDTO;
import com.example.coworking_back.model.Reviews;
import com.example.coworking_back.service.JWTService;
import com.example.coworking_back.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/review")
public class ReviewController {

    private final ReviewService reviewService;
    private final JWTService jwtService;

    @PostMapping("/create/{coworkingId}")
    public Reviews create(
            @RequestBody ReviewDTO reviewDTO,
            @PathVariable Long coworkingId,
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.replace("Bearer ", "");

        return reviewService.create(reviewDTO, coworkingId, token);
    }

    @DeleteMapping("/delete/{coworkingId}")
    public void delete(
            @PathVariable Long coworkingId,
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.replace("Bearer ", "");

    }

    @GetMapping("/get/get_review_by_id/{coworkingId}")
    public List<Reviews> getReviewByCoworkingId(@PathVariable Long coworkingId) {
        return reviewService.getReviewByCoworkingId(coworkingId);
    }
}
