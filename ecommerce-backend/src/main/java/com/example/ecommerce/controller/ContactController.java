package com.example.ecommerce.controller;

import com.example.ecommerce.entity.ContactMessage;
import com.example.ecommerce.repository.ContactMessageRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin
public class ContactController {
    private final ContactMessageRepository repo;
    public ContactController(ContactMessageRepository repo) { this.repo = repo; }

    @PostMapping
    public ResponseEntity<ContactMessage> create(@RequestBody ContactMessage msg) {
        return ResponseEntity.ok(repo.save(msg));
    }
}


