package com.pixalive.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private Double price;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"}) // prevent proxy issues
    private User user;

    public Product() {}

    public Product(String name, Double price, User user) {
        this.name = name;
        this.price = price;
        this.user = user;
    }

    // --- Getters ---
    public Long getId() { return id; }
    public String getName() { return name; }
    public Double getPrice() { return price; }
    public User getUser() { return user; }

    // --- Setters ---
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setPrice(Double price) { this.price = price; }
    public void setUser(User user) { this.user = user; }
}
