package net.mehdi.insetbackend;

import net.mehdi.insetbackend.entities.Product;
import net.mehdi.insetbackend.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class InsetBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(InsetBackendApplication.class, args);
    }

    // Ajoute les 3 produits au démarrage
    @Bean
    CommandLineRunner initProducts(ProductRepository productRepository) {
        return args -> {
            productRepository.save(new Product(null, "Ordinateur Portable", 1300, true));
            productRepository.save(new Product(null, "Imprimante Multifonction", 300, false));
            productRepository.save(new Product(null, "Smartphone 5G", 800, true));
        };
    }
}
