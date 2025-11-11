package com.example.coworking_back.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Reviews {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String content;
    private int rating;

    @ManyToOne
    @JoinColumn(name = "author_id")
    @JsonBackReference(value = "user_reviews")
    private Users author;

    @ManyToOne
    @JoinColumn(name = "coworking_id")
    @JsonBackReference(value = "coworking_reviews")
    private Coworking coworking;
}
