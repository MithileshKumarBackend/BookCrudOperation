import { Injectable } from "@nestjs/common";
import * as bookDto from "./data/book.dto";
import { randomUUID } from "crypto";

@Injectable()
export class BookService {
    private books: bookDto.Book[] = [];

    findAllBooks(): bookDto.Book[] {
        return this.books;
    }

    addBookService(book: bookDto.Book): string {
        book.id=randomUUID();
        this.books.push(book);
        return `Book added successfully!, ${book.id} `;
    }

    updateBookService(book: bookDto.Book): string {
        const index = this.books.findIndex(b => b.id === book.id);
        if (index === -1) return "Book not found!";
        this.books[index] = book;
        return "Book updated successfully!";
    }

    deleteBookService(bookId: string): string {
        const index = this.books.findIndex(book => book.id === bookId);
        if (index === -1) return "Book not found!";
        this.books.splice(index, 1);
        return "Book deleted successfully!";
    }
}
