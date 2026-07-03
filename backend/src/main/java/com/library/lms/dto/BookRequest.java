package com.library.lms.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Min;
import lombok.Data;

@Data
public class BookRequest {
    @NotBlank
    private String title;
    @NotBlank
    private String author;
    private String genre;
    private String isbn;
    private String publisher;
    private int publicationYear;
    @Min(0)
    private int totalCopies;
    private String coverImageUrl;
    private String description;
}
