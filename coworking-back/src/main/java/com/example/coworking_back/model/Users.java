package com.example.coworking_back.model;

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
@Table
public class Users {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String username;
    private String password;
    private String email;
    private String phone;
    private Role role;

    @OneToMany(mappedBy = "author")
    @JsonManagedReference(value = "user_coworking")
    private List<Coworking> coworkings;

    @OneToMany(mappedBy = "author")
    @JsonManagedReference(value = "user_reviews")
    private List<Reviews> reviews;

    @OneToMany(mappedBy = "author")
    @JsonManagedReference(value = "author_tariffs")
    private List<Tariff> tariffs;
}
