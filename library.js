
function Book(title, author, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.read = read;
}

let myLibrary = [
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', read: true },
  { title: 'Dune', author: 'Frank Herbert', read: false },
  { title: 'Project Hail Mary', author: 'Andy Weir', read: true }
];

let bookOne = new Book("Game of Thrones", "George R. R. Martin", true);
let bookTwo = new Book("Critique of Pure Reason", "Immanuel Kant", false);

myLibrary.push(bookOne, bookTwo);

const libraryContainer = document.querySelector('#library-container');
renderBookCards(myLibrary, libraryContainer);


function addBookToLibrary(title, author, read) {
  const book = new Book(title, author, read);
  myLibrary.push(book);
  return book;
}


function renderBookCards(books, container) {
  const fragment = document.createDocumentFragment();

  books.forEach((book) => {
    // 1. Create the main card wrapper
    const card = document.createElement('div');
    card.classList.add('book-card');

    // 2. Create and populate the title
    const titleEl = document.createElement('h3');
    titleEl.textContent = book.title;
    titleEl.classList.add('book-title');

    // 3. Create and populate the author
    const authorEl = document.createElement('p');
    authorEl.textContent = `By ${book.author}`;
    authorEl.classList.add('book-author');

    // 4. Create and populate the read status
    const statusEl = document.createElement('span');
    statusEl.textContent = book.read ? 'Read' : 'Not read yet';
    statusEl.classList.add('book-status', book.read ? 'is-read' : 'is-unread');

    // 5. Assemble the card
    card.append(titleEl, authorEl, statusEl);
    fragment.appendChild(card);
  });

  // 6. Append all cards to the DOM at once
  container.appendChild(fragment);
}



let uuid = crypto.randomUUID();
console.log(uuid);

console.log(myLibrary)




 /* when you add a form, remember that a checkbox gives you a real boolean through checkbox.
 checked, but a text input or select gives you a string. 
 If you ever read the status from a <select> with values like "true"/"false", 
 convert it with value === "true". */




