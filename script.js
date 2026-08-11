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
        card.appendChild(createdescription("id", this.id));
        card.appendChild(createdescription("title", this.title));
        card.appendChild(createdescription("author", this.author));
        card.appendChild(createdescription("noPages", this.noPages));
        card.appendChild(createdescription("read", this.read));
        return card;
    }
}

function createdescription(infoOf, info) {
    const description = document.createElement("p");
    description.textContent = `${infoOf}: ${info}`;
    return description;
}

function addBookToLibrary(title, author, noPages, read = false) {
    myLibrary.push(new Book(title, author, noPages, read));
}

function displayLibrary() {
    const body = document.querySelector("body");
    for (const book of myLibrary) {
        body.appendChild(book.createCardElement())
    }
}
