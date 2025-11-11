package com.example.coworking_back.controller;

import com.example.coworking_back.dto.LoginRequest;
import com.example.coworking_back.dto.RegisterRequest;
import com.example.coworking_back.model.Users;
import com.example.coworking_back.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class UserController {

    @Autowired
    private UserService service;

    @PostMapping("/register")
    public Users register(@RequestBody RegisterRequest request){
        Users user = new Users();
        user.setUsername(request.getUsername());
        user.setPassword(request.getPassword());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        return service.register(user);
    }

    @PostMapping("/login")
    public String login(@RequestBody LoginRequest loginRequest){
        return service.verify(loginRequest.getUsername(), loginRequest.getPassword());
    }
}