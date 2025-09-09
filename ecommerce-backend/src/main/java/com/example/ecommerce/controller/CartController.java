package com.example.ecommerce.controller;

import com.example.ecommerce.entity.Cart;
import com.example.ecommerce.repository.CartRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin
public class CartController {
    private final CartRepository cartRepository;
    public CartController(CartRepository cartRepository) { this.cartRepository = cartRepository; }

    @GetMapping
    public ResponseEntity<List<Cart>> list(@RequestParam Long userId) {
        return ResponseEntity.ok(cartRepository.findByUserId(userId));
    }

    @PostMapping
    public ResponseEntity<Cart> add(@RequestBody Cart cart) {
        return ResponseEntity.ok(cartRepository.save(cart));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remove(@PathVariable Long id) {
        cartRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}


