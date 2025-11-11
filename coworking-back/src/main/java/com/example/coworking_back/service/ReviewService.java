package com.example.coworking_back.service;

import com.example.coworking_back.dto.ReviewDTO;
import com.example.coworking_back.model.Coworking;
import com.example.coworking_back.model.Reviews;
import com.example.coworking_back.model.Users;
import com.example.coworking_back.repository.CoworkingRepository;
import com.example.coworking_back.repository.ReviewRepository;
import com.example.coworking_back.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

import static java.rmi.server.LogStream.log;

@Service
@RequiredArgsConstructor
@Slf4j
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;
    private final CoworkingRepository coworkingRepository;

    private final JWTService jwtService;

    public Reviews create(
            ReviewDTO reviewDTO,
            Long coworkingId,
            String token
    ) {
        String username = jwtService.extractUsername(token);

        Users author = userRepository.findByUsername(username);
        Coworking coworking = coworkingRepository.findById(coworkingId)
                .orElseThrow(() -> new RuntimeException("Coworking not found"));

        Reviews reviews = new Reviews();
        reviews.setContent(reviewDTO.getContent());
        reviews.setRating(reviewDTO.getRating());
        reviews.setAuthor(author);
        reviews.setCoworking(coworking);

        return reviewRepository.save(reviews);
    }

    public void delete(
            Long coworkingId,
            String token
    ) {
        String username = jwtService.extractUsername(token);

        Users author = userRepository.findByUsername(username);
        Coworking coworking = coworkingRepository.findById(coworkingId)
                .orElseThrow(() -> new RuntimeException("Coworking not found"));

        if(!coworking.getAuthor().equals(author)) {
            log("You can delete only your own coworkings");
        }

    }

    public List<Reviews> getReviewByCoworkingId(Long coworkingId) {
        Coworking coworking = coworkingRepository.findById(coworkingId)
                .orElseThrow(() -> new RuntimeException("Coworking not found"));

        return reviewRepository.getReviewByCoworkingId(coworkingId);
    }

}
