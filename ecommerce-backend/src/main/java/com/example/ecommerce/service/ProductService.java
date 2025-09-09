package com.example.ecommerce.service;

import com.example.ecommerce.entity.Product;
import com.example.ecommerce.entity.RelatedProduct;
import com.example.ecommerce.repository.ProductRepository;
import com.example.ecommerce.repository.RelatedProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final RelatedProductRepository relatedRepository;

    public ProductService(ProductRepository productRepository, RelatedProductRepository relatedRepository) {
        this.productRepository = productRepository;
        this.relatedRepository = relatedRepository;
    }

    public List<Product> search(String q) {
        return productRepository.findByNameContainingIgnoreCase(q == null ? "" : q);
    }

    public List<Product> related(Long id) {
        List<Long> ids = relatedRepository.findByProductId(id).stream().map(RelatedProduct::getRelatedProductId).collect(Collectors.toList());
        return productRepository.findAllById(ids);
    }
}


