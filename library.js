let myLibrary = [];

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


function addBookToLibrary(books, title, author, read) {
  myLibrary.push({title, author, read});
  return books;
}



const users = [
  { id: 1, name: 'Alice', role: 'Admin', email: 'alice@example.com' },
  { id: 2, name: 'Bob', role: 'Editor', email: 'bob@example.com' },
  { id: 3, name: 'Charlie', role: 'Viewer', email: 'charlie@example.com' }
];

function renderCards(array) {
  const container = document.getElementById('card-container');

  // Map each object to an HTML string and join them together
  const cardsHTML = array.map((book) => {
    return `
      <div class="card">
        <h3>${book.name}</h3>
        <p><strong>Role:</strong> ${book.title}</p>
        <p><strong>Email:</strong> ${book.author}</p>
        <p><strong>Email:</strong> ${book.read}</p>
      </div>
    `;
  }).join('');

  // Inject the generated HTML into the container
  
  container.textContent = cardsHTML;
}

// Call the function to render the cards
renderCards(myLibrary);

// (Note: If your array contains untrusted user input, use document.createElement() 
// and textContent instead of innerHTML to prevent XSS security vulnerabilities.)



// function displayBooks(array) {
 // array.forEach((Book) => {
   // alert("Hello world!")(Book);
 // });
// } 


// let animals = ["fox", "elephant", "wolf"];

  //  let str = "List of books:\n"
  //  for (let myLibrary of myLibrarys) {
  //      let itemNum = myLibrarys.indexOf(myLibrary) + 1;
  //      str += `${itemNum}: ${myLibrary}\n`
  //  }

   // alert(str)


displayBooks(myLibrary);





let uuid = crypto.randomUUID();
console.log(uuid);

bookOne.sayBook()
bookTwo.sayBook()





myLibrary.push(bookOne, bookTwo);
  console.log(myLibrary);

