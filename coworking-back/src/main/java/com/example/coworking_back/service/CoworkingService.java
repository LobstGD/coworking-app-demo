package com.example.coworking_back.service;

import com.example.coworking_back.dto.CoworkingDTO;
import com.example.coworking_back.model.CardImage;
import com.example.coworking_back.model.Coworking;
import com.example.coworking_back.model.Users;
import com.example.coworking_back.repository.CoworkingRepository;
import com.example.coworking_back.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CoworkingService {

    private final CoworkingRepository coworkingRepository;
    private final UserRepository userRepository;
    private final JWTService jwtService;

    public Coworking create(CoworkingDTO coworkingDTO, MultipartFile logo, MultipartFile mainImage,
                            List<MultipartFile> galleryImages, String token) {
        String username = jwtService.extractUsername(token);
        Users author = userRepository.findByUsername(username);

        Coworking coworking = new Coworking();
        coworking.setRegion(coworkingDTO.getRegion());
        coworking.setCity(coworkingDTO.getCity());
        coworking.setInn(coworkingDTO.getInn());
        coworking.setAbbreviation(coworkingDTO.getAbbreviation());
        coworking.setName(coworkingDTO.getName()); // БЫЛО: coworkingDTO.getAbbreviation() - ЭТО БАГ!
        coworking.setFull_name(coworkingDTO.getFull_name());
        coworking.setAddress(coworkingDTO.getAddress());
        coworking.setPhone(coworkingDTO.getPhone());
        coworking.setEmail(coworkingDTO.getEmail());
        coworking.setSite(coworkingDTO.getSite());
        coworking.setType(coworkingDTO.getType());
        coworking.setAuthor(author);

        List<CardImage> cardImages = new ArrayList<>();

        // Сохраняем логотип
        if (logo != null && !logo.isEmpty()) {
            try {
                String logoUrl = saveImageToFileSystem(logo);
                coworking.setLogoUrl(logoUrl);
            } catch (IOException e) {
                throw new RuntimeException("Ошибка при сохранении логотипа: " + e.getMessage());
            }
        }

        // Сохраняем главное изображение
        if (mainImage != null && !mainImage.isEmpty()) {
            try {
                String mainImageUrl = saveImageToFileSystem(mainImage);
                coworking.setMainImageUrl(mainImageUrl);
            } catch (IOException e) {
                throw new RuntimeException("Ошибка при сохранении главного изображения: " + e.getMessage());
            }
        }

        // Сохраняем галерею
        for (MultipartFile galleryImage : galleryImages) {
            if (galleryImage != null && !galleryImage.isEmpty()) {
                try {
                    String galleryImageUrl = saveImageToFileSystem(galleryImage);
                    CardImage cardImage = new CardImage();
                    cardImage.setImageUrl(galleryImageUrl);
                    cardImage.setCoworking(coworking);
                    cardImages.add(cardImage);
                } catch (IOException e) {
                    throw new RuntimeException("Ошибка при сохранении изображения галереи: " + e.getMessage());
                }
            }
        }

        coworking.setImages(cardImages);
        Coworking savedCoworking = coworkingRepository.save(coworking);

        // Очищаем циклические ссылки
        if (savedCoworking.getImages() != null) {
            savedCoworking.getImages().forEach(img -> img.setCoworking(null));
        }

        return savedCoworking;
    }

    private String saveImageToFileSystem(MultipartFile file) throws IOException {
        String folder = "uploads/";
        File dir = new File(folder);
        if (!dir.exists()) dir.mkdirs();

        String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        Path path = Paths.get(folder + fileName);
        Files.write(path, file.getBytes());

        // Возвращаем путь для доступа с фронтенда
        return "/uploads/" + fileName;
    }

    public Coworking updateCoworking(Long coworkingId, CoworkingDTO coworkingDTO, String token) {
        String username = jwtService.extractUsername(token);

        Users author = userRepository.findByUsername(username);

        Coworking newCoworking = coworkingRepository.getReferenceById(coworkingId);

        if(!newCoworking.getAuthor().getUsername().equals(author.getUsername())) {
            throw new RuntimeException("You can change only your own cards");
        }

        newCoworking.setInn(coworkingDTO.getInn());
        newCoworking.setAbbreviation(coworkingDTO.getAbbreviation());
        newCoworking.setName(coworkingDTO.getAbbreviation());
        newCoworking.setFull_name(coworkingDTO.getFull_name());
        newCoworking.setAddress(coworkingDTO.getAddress());
        newCoworking.setPhone(coworkingDTO.getPhone());
        newCoworking.setEmail(coworkingDTO.getEmail());
        newCoworking.setSite(coworkingDTO.getSite());
        newCoworking.setType(coworkingDTO.getType());

        coworkingRepository.save(newCoworking);

        return newCoworking;
    }

    public List<Coworking> getCoworkingByUserToken(String token) {
        String username = jwtService.extractUsername(token);

        Users author = userRepository.findByUsername(username);
        return coworkingRepository.findByAuthorId(author.getId());
    }

    public List<Coworking> getAllCoworking() {
        return coworkingRepository.findAll();
    }
    public Coworking findByName(String name) {
        return coworkingRepository.findByName(name);
    }

    // В CoworkingRepository.java

}
