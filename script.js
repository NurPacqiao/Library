class Book {
    constructor(title, author, pages, isRead) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.isRead = isRead;
    }

    toggleRead() {
        this.isRead = !this.isRead;
    }
}

class Library {
    constructor() {
        this.books = [];
        this.container = document.querySelector('.booklist');
    }

    addBook(title, author, pages, isRead) {
        const new_book = new Book(title, author, pages, isRead);
        this.books.push(new_book);
        this.render();
    }

    // --- FIX APPLIED HERE ---
    removeBook(id) {
        this.books = this.books.filter(book => book.id !== id);
        this.render();
    }

    render() {
        this.container.innerHTML = '';

        this.books.forEach((book) => {
            const bookContainer = document.createElement('div');
            bookContainer.classList.add('book-container');

            const borderColor = book.isRead ? 'green' : 'red';
            bookContainer.style.border = `1.5px solid ${borderColor}`;

            bookContainer.innerHTML = `
                <p class="book-info">${book.title}</p>
                <p class="book-info">${book.author}</p>
                <p class="book-info">${book.pages}</p>
                <button class="btn read-btn" style="background:${borderColor}">
                    ${book.isRead ? 'Finished' : 'Not Finished'}
                </button>
                <button class="btn remove-btn">Remove</button>
            `;

            // This arrow function works perfectly because 'this' refers to the Library instance
            bookContainer.querySelector('.read-btn').addEventListener('click', () => {
                book.toggleRead();
                this.render();
            });

            bookContainer.querySelector('.remove-btn').addEventListener('click', () => {
                this.removeBook(book.id);
            });

            this.container.appendChild(bookContainer);
        });
    }
}

// --- INITIALIZATION ---

const myLibrary = new Library();

const addBtn = document.querySelector('.add');
const submitBtn = document.querySelector('.submit-btn');
const overlay = document.querySelector('.overlay');

submitBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const title = document.querySelector('#title').value;
    const author = document.querySelector('#author').value;
    const pages = document.querySelector('#pages').value + " pages";
    const isRead = document.querySelector('#read').checked;

    if (title === "" || author === "") return;

    myLibrary.addBook(title, author, pages, isRead);

    document.querySelector('#title').value = '';
    document.querySelector('#author').value = '';
    document.querySelector('#pages').value = '';
    document.querySelector('#read').checked = false;
    overlay.style.display = 'none';
});

addBtn.addEventListener('click', () => overlay.style.display = 'flex');
overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.style.display = 'none';
});