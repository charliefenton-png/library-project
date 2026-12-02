let myLibrary = [
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', read: true },
  { title: 'Dune', author: 'Frank Herbert', read: false },
  { title: 'Project Hail Mary', author: 'Andy Weir', read: true }
];

let bookOne = new Book("Game of Thrones", "George R. R. Martin", "read");

let bookTwo = new Book("Critique of Pure Reason", "Immanuel Kant", "read");





function Book(title, author, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.author = author;
  this.read = read
  this.sayBook = function() {
    console.log(this.title, this.author, this.read);
  };
}


function addBookToLibrary(title, author, read) {
  myLibrary.push({title, author, read});
  return title, author, read;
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


// Assumes <div id="library-container"></div> exists in your HTML
const libraryContainer = document.querySelector('#library-container');
renderBookCards(myLibrary, libraryContainer);










let uuid = crypto.randomUUID();
console.log(uuid);




myLibrary.push(bookOne, bookTwo);
  console.log(myLibrary);

