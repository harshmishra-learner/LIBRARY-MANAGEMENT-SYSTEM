package com.library.lms.service;

import com.library.lms.dto.BookRequest;
import com.library.lms.entity.Book;
import com.library.lms.repository.BookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookService {

    private final BookRepository bookRepository;

    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    public Book getBookById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Book not found with id: " + id));
    }

    public List<Book> search(String query) {
        if (query == null || query.isBlank()) {
            return getAllBooks();
        }
        return bookRepository.search(query);
    }

    public Book addBook(BookRequest req) {
        Book book = Book.builder()
                .title(req.getTitle())
                .author(req.getAuthor())
                .genre(req.getGenre())
                .isbn(req.getIsbn())
                .publisher(req.getPublisher())
                .publicationYear(req.getPublicationYear())
                .totalCopies(req.getTotalCopies())
                .availableCopies(req.getTotalCopies())
                .coverImageUrl(req.getCoverImageUrl())
                .description(req.getDescription())
                .build();
        return bookRepository.save(book);
    }

    public Book updateBook(Long id, BookRequest req) {
        Book book = getBookById(id);
        int copiesDiff = req.getTotalCopies() - book.getTotalCopies();

        book.setTitle(req.getTitle());
        book.setAuthor(req.getAuthor());
        book.setGenre(req.getGenre());
        book.setIsbn(req.getIsbn());
        book.setPublisher(req.getPublisher());
        book.setPublicationYear(req.getPublicationYear());
        book.setTotalCopies(req.getTotalCopies());
        book.setAvailableCopies(Math.max(0, book.getAvailableCopies() + copiesDiff));
        book.setCoverImageUrl(req.getCoverImageUrl());
        book.setDescription(req.getDescription());

        return bookRepository.save(book);
    }

    public void deleteBook(Long id) {
        bookRepository.deleteById(id);
    }
}
