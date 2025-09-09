package com.example.ecommerce.controller;

import com.example.ecommerce.entity.Wishlist;
import com.example.ecommerce.repository.WishlistRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@CrossOrigin
public class WishlistController {
    private final WishlistRepository wishlistRepository;
    public WishlistController(WishlistRepository wishlistRepository) { this.wishlistRepository = wishlistRepository; }

    @GetMapping
    public ResponseEntity<List<Wishlist>> list(@RequestParam Long userId) {
        return ResponseEntity.ok(wishlistRepository.findByUserId(userId));
    }

    @PostMapping
    public ResponseEntity<Wishlist> add(@RequestBody Wishlist item) {
        return ResponseEntity.ok(wishlistRepository.save(item));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remove(@PathVariable Long id) {
        wishlistRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}


