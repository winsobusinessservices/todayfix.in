package dev.misfit.Authentication.config;

import dev.misfit.Authentication.entities.User;
import dev.misfit.Authentication.entities.enums.Provider;
import dev.misfit.Authentication.entities.enums.Roles;
import dev.misfit.Authentication.repositories.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@AllArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            User adminUser = User.builder()
                    .name("admin")
                    .email("admin@Todayfix.in")
                    .password(passwordEncoder.encode("test123"))
                    .roles(Roles.ADMIN)
                    .provider(Provider.LOCAL)
                    .enable(true)
                    .build();
            userRepository.save(adminUser);
            System.out.println(">>> Seeded default admin user (Email: admin@Todayfix.in, Password: test123)");
        }
    }
}
