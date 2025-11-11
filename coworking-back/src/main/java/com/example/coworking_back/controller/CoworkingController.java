package com.example.coworking_back.controller;

import com.example.coworking_back.dto.CoworkingDTO;
import com.example.coworking_back.model.Coworking;
import com.example.coworking_back.service.CoworkingService;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/coworking")
@RequiredArgsConstructor
public class CoworkingController {

    private final CoworkingService coworkingService;

    @GetMapping("/get/all")
    public List<Coworking> getAllCoworking(){
        return coworkingService.getAllCoworking();
    }

    @GetMapping("/get/get_by_token")
    public List<Coworking> getCardsByUserToken(@RequestHeader("Authorization") String authHeader) {
        String token = authHeader.replace("Bearer ", "");

        return coworkingService.getCoworkingByUserToken(token);
    }

    @PostMapping(value = "/create", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Coworking create(
            @RequestParam("coworkingData") String coworkingDataJson,
            @RequestParam(value = "logo", required = false) MultipartFile logo,
            @RequestParam(value = "mainImage", required = false) MultipartFile mainImage,
            @RequestParam(value = "galleryImage0", required = false) MultipartFile galleryImage0,
            @RequestParam(value = "galleryImage1", required = false) MultipartFile galleryImage1,
            @RequestParam(value = "galleryImage2", required = false) MultipartFile galleryImage2,
            @RequestParam(value = "galleryImage3", required = false) MultipartFile galleryImage3,
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.replace("Bearer ", "");

        try {
            // Парсим JSON вручную
            ObjectMapper objectMapper = new ObjectMapper();
            CoworkingDTO coworkingDTO = objectMapper.readValue(coworkingDataJson, CoworkingDTO.class);

            List<MultipartFile> galleryImages = Arrays.asList(galleryImage0, galleryImage1, galleryImage2, galleryImage3);

            return coworkingService.create(coworkingDTO, logo, mainImage, galleryImages, token);
        } catch (Exception e) {
            throw new RuntimeException("Ошибка парсинга JSON: " + e.getMessage());
        }
    }
    // В CoworkingController.java
    @GetMapping("/get/by-name/{name}")
    public ResponseEntity<Coworking> getCoworkingByName(@PathVariable String name) {
        try {
            Coworking coworking = coworkingService.findByName(name);
            if (coworking != null) {
                return ResponseEntity.ok(coworking);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

}
