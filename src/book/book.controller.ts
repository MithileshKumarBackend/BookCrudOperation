import { Body, Controller, Delete, Get, Param, Put, Post } from "@nestjs/common";
import { BookService } from "./book.service";
import * as bookDto from "./data/book.dto";

@Controller("book")
export class BookController {
    constructor(private bookService: BookService) { }

    @Get("/findAll")
    getAllBooks(): bookDto.Book[] {
        return this.bookService.findAllBooks();
    }

    @Put("/update")
    updateBook(@Body() book: bookDto.Book): string {
        return this.bookService.updateBookService(book);
    }

    @Delete("/delete/:id")
    deleteBook(@Param("id") bookId: string): string {
        return this.bookService.deleteBookService(bookId);
    }

    @Post("/add")
    addBook(@Body() book: bookDto.Book): string {
        return this.bookService.addBookService(book);
    }
}
