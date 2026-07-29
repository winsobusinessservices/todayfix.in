package dev.misfit.Authentication.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(
        name = "cities",
        indexes = {
                @Index(name = "idx_name", columnList = "name")
        }
)
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class City {
    @Id
    @EqualsAndHashCode.Include
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    @Column(name = "city_id")
    private Long id;
    private String name;
    private String state;
    private String slug;
    @JsonIgnore
    @OneToMany(mappedBy = "city")
    @Builder.Default
    private List<Business> businesses = new ArrayList<>();
}
