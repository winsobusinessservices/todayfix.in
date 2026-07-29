package dev.misfit.Authentication.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import dev.misfit.Authentication.entities.enums.BusinessStatus;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(
        name = "businesses",
        indexes = {
                @Index(name = "idx_city", columnList = "city_id"),
                @Index(name = "idx_category", columnList = "category_id"),
                @Index(name = "idx_area", columnList = "area"),
                @Index(name = "idx_slug", columnList = "slug"),
                @Index(name = "idx_verified", columnList = "status")
        }
)
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@EntityListeners(AuditingEntityListener.class)
public class Business {
    @Id
    @EqualsAndHashCode.Include
    @SequenceGenerator(name = "biz_seq", sequenceName = "business_seq", allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "biz_seq")
    @Column(name = "business_id")
    private Long id;
    @Column(nullable = false)
    @NotBlank
    private String businessName;
    @Column(unique = true)
    private String slug;
    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private Category category;
    @Column(columnDefinition = "TEXT")
    private String description;
    @Column(nullable = false)
    @NotBlank
    private String address;
    @Column(nullable = false)
    @NotBlank
    private String area;
    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "city_id")
    private City city;
    @NotBlank
    private String state;
    @Column(length = 15)
    private String phoneNumber;
    @Column(length = 15)
    private String whatsappNumber;
    @Email
    private String email;
    private String website;
    private String logo;
    private String coverImage;
    @Enumerated(EnumType.STRING)
    private BusinessStatus status = BusinessStatus.PENDING;
    @Column(columnDefinition = "TEXT")
    private String googleMapsEmbed;
    private Double rating = 0.0;
    private Integer totalReviews = 0;
    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime createdAt;
    @LastModifiedDate
    private LocalDateTime updatedAt;

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    private User owner;

    @JsonIgnore
    @OneToMany(mappedBy = "business", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Review> reviews = new ArrayList<>();

    @JsonIgnore
    @OneToMany(mappedBy = "business", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<BusinessImage> images = new ArrayList<>();

    @JsonIgnore
    @OneToMany(mappedBy = "business", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Enquiry> enquiries = new ArrayList<>();

    @OneToMany(
            mappedBy = "business",
            cascade = CascadeType.ALL,
            orphanRemoval = true)
    @Builder.Default
    private List<BusinessServiceEntity> services = new ArrayList<>();
}
