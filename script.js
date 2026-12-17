const bookListUL = document.getElementById("bookList");
const addBookForm = document.getElementById("addBookForm");
const newBookTitleInput = document.getElementById("newBookTitle");
const newBookAuthorInput = document.getElementById("newBookAuthor");

function fetchAndLogBooks() {
  console.log("Fetching books...");
  mockApi
    .getBooks()
    .then((response) => response.json())
    .then((data) => {
      console.log("Books data received:", data);
    })
    .catch((error) => {
      console.log(error);
    });
}
fetchAndLogBooks();
function clearBookList() {
  bookListUL.innerHTML = "";
}

function showLoadingMessage() {
  bookListUL.innerHTML = "<li>Loading books...</li>";
}

function showErrorMessage(message) {
  bookListUL.innerHTML = `<li style="color: red;">Error: ${message}</li>`;
}

function fetchAndDisplayBooks() {
  console.log("Fetching books for display...");
  mockApi
    .getBooks()
    .then((response) => response.json())
    .then((booksData) => {
      displayBooks(booksData);
      console.log("Books data received:", booksData);
    })
    .catch((error) => {
      console.error("Error fetching books for display:", error);
      bookListUL.innerHTML =
        "<li>Error loading books. Please try again later.</li>";
    });
}
function clearBookList() {
  bookListUL.innerHTML = ""; 
}
function displayBooks(booksArray) {
  clearBookList();
  booksArray.forEach((book) => {
    const li = document.createElement("li");
    li.textContent = `${book.title} by ${book.author}`;
    bookListUL.appendChild(li);
  });
}

function handleFormSubmit(event) {
  event.preventDefault();

  const title = newBookTitleInput.value.trim();
  const author = newBookAuthorInput.value.trim();

  if (!title || !author) {
    alert("Please enter both title and author.");
    return;
  }

  const newBook = {
    title: title,
    author: author,
  };

  console.log("New book to add:", newBook);

  const fetchOptions = {

    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newBook),
  };

  console.log("Fetch options for POST:", fetchOptions);
  mockApi
    .addBook(newBook, fetchOptions)
    .then((response) => {
      if (!response) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((addedBook) => {
      console.log("Book added:", addedBook);
      fetchAndDisplayBooks();
    })
    .catch((error) => {
      console.error("Error adding book:", error);
    });

  addBookForm.reset();
  newBookTitleInput.focus();
}

addBookForm.addEventListener("submit", handleFormSubmit);

document.addEventListener("DOMContentLoaded", () => {
  fetchAndDisplayBooks();
});
fetchAndDisplayBooks();
