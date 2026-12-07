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
  new Book('The Hobbit', 'J.R.R. Tolkien', true),
  new Book('Dune', 'Frank Herbert', false),
  new Book('Project Hail Mary', 'Andy Weir', true)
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
    const statusEl = document.createElement('button');
    statusEl.classList.add('readButton');
    statusEl.textContent = book.read ? 'Read' : 'Not read yet';
    statusEl.classList.add('book-status', book.read ? 'is-read' : 'is-unread');
    
    const removeButton = document.createElement('button');
    removeButton.textContent = "Remove";
    removeButton.classList.add("rButton");
    removeButton.addEventListener('click', function() {
            card.remove();
         });
    

    // 5. Assemble the card
    card.append(titleEl, authorEl, statusEl, removeButton);
    fragment.appendChild(card);
    card.dataset.id = book.id;
  });

  // 6. Append all cards to the DOM at once
  container.appendChild(fragment);
}


const newBookForm = document.querySelector('.bookForm');
const newBookDialog = document.querySelector('#new-book');

newBookForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(newBookForm);
  const title = data.get('title');
  const author = data.get('author');
  const read = data.get('readornot') === 'read'; // string -> real boolean

  const book = addBookToLibrary(title, author, read);
  renderBookCards([book], libraryContainer);

  newBookForm.reset();
  newBookDialog.close();
});






console.log(myLibrary)


/* Then every book in the array is a real Book with its own id, 
and addBookToLibrary works the same way for anything added later.

One small thing: renderBookCards doesn't use the id yet. 
A common next step is storing it on the card so you can find the right book later, 
for example for a remove or toggle-read button:


// Source - https://stackoverflow.com/a/36809391
// Posted by Clovis Portron, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-04, License - CC BY-SA 3.0






javascript
card.dataset.id = book.id; */



 /* when you add a form, remember that a checkbox gives you a real boolean through checkbox.
 checked, but a text input or select gives you a string. 
 If you ever read the status from a <select> with values like "true"/"false", 
 convert it with value === "true". */




