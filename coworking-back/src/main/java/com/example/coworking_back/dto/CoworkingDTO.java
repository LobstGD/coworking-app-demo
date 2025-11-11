package com.example.coworking_back.dto;

import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
public class CoworkingDTO {
    private String region;
    private String city;
    private String inn;
    private String abbreviation;
    private String name;
    private String full_name;
    private String address;
    private String phone;
    private String email;
    private String site;
    private String type;

    private MultipartFile logo;
    private MultipartFile mainImage;
    private MultipartFile galleryImage0;
    private MultipartFile galleryImage1;
    private MultipartFile galleryImage2;
    private MultipartFile galleryImage3;
}