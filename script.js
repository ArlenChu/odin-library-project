const myLibrary = [];

class Book {
    constructor(title, author, noPages, read = false) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.noPages = noPages;
        this.read = read;
    }

    createCardElement() {
        const card = document.createElement("div");
        card.appendChild("id", this.id);
        card.appendChild("title", this.title);
        card.appendChild("author", this.author);
        card.appendChild("noPages", this.noPages);
        card.appendChild("read", this.read);
        return card;
    }
}

function createdescription(infoOf, info) {
    const description = document.createElement("p");
    description.textContent = `${infoOf}: ${this.info}`;
}

function addBookToLibrary(title, author, noPages, read = false) {
    myLibrary.push(Book(title, author, noPages, read));
}

function displayLibrary {
    const body = document.querySelector("body");
    for (const book of myLibrary) {
        body.appendChild(book.createCardElement())
    }
}
