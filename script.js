let myLibrary = [];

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
        card.classList.add("card")
        card.appendChild(createdescription("id", this.id));
        card.appendChild(createdescription("title", this.title));
        card.appendChild(createdescription("author", this.author));
        card.appendChild(createdescription("noPages", this.noPages));
        card.appendChild(createdescription("read", this.read));
        const removeButton = document.createElement("button");
        removeButton.classList.add("removeButton")
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => {
            myLibrary = myLibrary.filter(book => book.id !== this.id);
            displayLibrary();
        });
        card.appendChild(removeButton)
        const readButton = document.createElement("button");
        readButton.classList.add("readButton")
        readButton.textContent = "Read";
        readButton.addEventListener("click", () => {
            this.read = !this.read;
            displayLibrary();
        });
        card.appendChild(readButton);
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
    const grid = document.querySelector("#grid");
    grid.remove();
    const newgrid = document.createElement("div");
    body.appendChild(newgrid);
    newgrid.id = "grid";
    for (const book of myLibrary) {
        newgrid.appendChild(book.createCardElement());
    }
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295);
displayLibrary();

const newBookBtn = document.querySelector("#new-book-btn");
const dialog = document.querySelector("#book-form-dialog");
const closeDialogBtn = document.querySelector("#close-dialog-btn");
const bookForm = document.querySelector("#book-form");

newBookBtn.addEventListener('click', () => {
    dialog.showModal();
});


closeDialogBtn.addEventListener('click', () => {
    dialog.close();
});

bookForm.addEventListener('sumbit', (event) => {
    event.preventDefault();

    const titleValue = document.querySelector('#title').value;
    const authorValue = document.querySelector('#author').value;
    const pagesValue = document.querySelector('#pages').value;
    const readValue = document.querySelector('#read').checked;

    addBookToLibrary(titleValue, authorValue, pagesValue, readValue);

    bookForm.reset();
    dialog.close();

    displayLibrary();
});