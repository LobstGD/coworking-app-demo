package com.example.coworking_back.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Coworking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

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

    // Добавьте эти поля для логотипа и изображений
    private String logoUrl;        // URL логотипа
    private String mainImageUrl;   // URL главного изображения

    @ManyToOne
    @JoinColumn(name = "author_id")
    @JsonBackReference
    private Users author;

    @OneToMany(mappedBy = "coworking")
    @JsonManagedReference(value = "coworking_images")
    private List<CardImage> images;

    @OneToMany(mappedBy = "coworking")
    @JsonManagedReference(value = "coworking_reviews")
    private List<Reviews> reviews;

    @OneToMany(mappedBy = "coworking")
    @JsonManagedReference(value = "coworking_tariffs")
    private List<Tariff> tariffs;
}