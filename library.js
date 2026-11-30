let bookOne = new Book("Game of Thrones", "George R. R. Martin", "read");

let bookTwo = new Book("Critique of Pure Reason", "Immanuel Kant", "read");


const myLibrary = [];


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


function addBookToLibrary(books, title, author, read) {
  myLibrary.push({title, author, read});
  return books;
}


function displayBook() {
  for (int i = 0; i < myLibrary.length; i++) {
  System.out.println(cars[i]);
}};



let uuid = crypto.randomUUID();
console.log(uuid);

bookOne.sayBook()
bookTwo.sayBook()





myLibrary.push(bookOne, bookTwo);
  console.log(myLibrary);

