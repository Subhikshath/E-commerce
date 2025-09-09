package com.example.ecommerce.controller;

import com.example.ecommerce.entity.Product;
import com.example.ecommerce.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin
public class ProductController {
    private final ProductService productService;
    public ProductController(ProductService productService) { this.productService = productService; }

    @GetMapping
    public ResponseEntity<List<Product>> search(@RequestParam(value = "q", required = false) String q) {
        return ResponseEntity.ok(productService.search(q));
    }

    @GetMapping("/{id}/related")
    public ResponseEntity<List<Product>> related(@PathVariable Long id) {
        return ResponseEntity.ok(productService.related(id));
    }
}


