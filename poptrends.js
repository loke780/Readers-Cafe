
// document.addEventListener("DOMContentLoaded", fetchTrendingBooks);

// let startIndex = 0; 
// const maxResults = 8;

// document.getElementById("loadMore").addEventListener("click", fetchTrendingBooks);

// async function fetchTrendingBooks() {
//     const apiKey = "AIzaSyBr-X2BkIK4iI52NDF09QDwPKRL53tTKdg";
//     const query = "bestseller";
//     const url = `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=${maxResults}&startIndex=${startIndex}&key=${apiKey}`;

//     console.log("Fetching books from: ", url); 
//     try {
//         const response = await fetch(url);
//         const data = await response.json();
        
//         if (data.items && data.items.length > 0) {
//             displayBooks(data.items);
//             startIndex += maxResults; 
//         } else {
//             console.log("No more books to load.");
//             document.getElementById("loadMore").style.display = "none"; 
//         }

//     } catch (error) {
//         console.error("Error fetching books: ", error);
//     }
// }

// function displayBooks(books) {
//     const booksContainer = document.getElementById("book-container");
//     booksContainer.innerHTML = ""; 

//     books.forEach(book => {
//         const bookInfo = book.volumeInfo;
//         const bookElement = document.createElement("div");
//         bookElement.classList.add("book");

//         const authors = bookInfo.authors ? bookInfo.authors.join(", ") : "Unknown Author";
//         const bookImage = bookInfo.imageLinks?.thumbnail || 'placeholder.jpg';

//         bookElement.innerHTML = `
//             <img src="${bookImage}" alt="${bookInfo.title}" onclick="displayBook('${book.id}')">
//             <h3 onclick="displayBook('${book.id}')">${bookInfo.title}</h3>
//             <p>${authors}</p>
//         `;

//         booksContainer.appendChild(bookElement);
//     });
// }

// function displayBook(bookId) {
//     window.open(`https://books.google.co.in/books?id=${bookId}`, '_blank');
//     fetchBookText(bookId);
// }

// function fetchBookText(bookId) {
//     fetch(`https://www.googleapis.com/books/v1/volumes/${bookId}`)
//         .then(response => response.json())
//         .then(data => {
//             let bookText = data.volumeInfo.description || "No description available.";
//             document.getElementById("book-content").innerText = bookText;
//         })
//         .catch(error => console.error("Error fetching book details:", error));
// }

// function speakText() {
//     let text = document.getElementById("book-content").innerText;
//     if (!text) {
//         alert("No description available to read.");
//         return;
//     }
//     let speech = new SpeechSynthesisUtterance(text);
//     speech.rate = 1;
//     speech.pitch = 1;
//     speech.lang = "en-US";
//     window.speechSynthesis.speak(speech);
// }

// document.getElementById("exploreBooksBtn").addEventListener("click", function(e) {
//     e.preventDefault(); 
//     document.getElementById("trending-books").scrollIntoView({
//         behavior: "smooth"
//     });
// });



// 2nd time changed 
// document.addEventListener("DOMContentLoaded", fetchTrendingBooks);

// let startIndex = 0; 
// const maxResults = 8;

// document.getElementById("loadMore").addEventListener("click", fetchTrendingBooks);

// async function fetchTrendingBooks() {
//     const apiKey = "AIzaSyBr-X2BkIK4iI52NDF09QDwPKRL53tTKdg";
//     const query = "bestseller";
//     const url = `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=${maxResults}&startIndex=${startIndex}&key=${apiKey}`;

//     console.log("Fetching books from: ", url); 
//     try {
//         const response = await fetch(url);
//         const data = await response.json();
        
//         if (data.items && data.items.length > 0) {
//             displayBooks(data.items);
//             startIndex += maxResults; 
//         } else {
//             console.log("No more books to load.");
//             document.getElementById("loadMore").style.display = "none"; 
//         }

//     } catch (error) {
//         console.error("Error fetching books: ", error);
//     }
// }

// function displayBooks(books) {
//     const booksContainer = document.getElementById("book-container");
//     // Removed this line so older books stay when loading more:
//     // booksContainer.innerHTML = "";

//     books.forEach(book => {
//         const bookInfo = book.volumeInfo;
//         const bookElement = document.createElement("div");
//         bookElement.classList.add("book");

//         const authors = bookInfo.authors ? bookInfo.authors.join(", ") : "Unknown Author";
//         const bookImage = bookInfo.imageLinks?.thumbnail || 'placeholder.jpg';

//         bookElement.innerHTML = `
//             <a href="book.html?id=${book.id}">
//                 <img src="${bookImage}" alt="${bookInfo.title}">
//                 <h3>${bookInfo.title}</h3>
//             </a>
//             <p>${authors}</p>
//         `;

//         booksContainer.appendChild(bookElement);
//     });
// }

// // Optional: Explore button scroll
// document.getElementById("exploreBooksBtn").addEventListener("click", function(e) {
//     e.preventDefault(); 
//     document.getElementById("trending-books").scrollIntoView({
//         behavior: "smooth"
//     });
// });

//3rd change

// // trendingBooks.js (using Open Library API)

// const trendingBooksContainer = document.getElementById("book-container"); const loadMoreBtn = document.getElementById("loadMore"); let trendingStartIndex = 0; const trendingLimit = 10;

// // Simulated trending topic const trendingQuery = "bestsellers";

// async function fetchTrendingBooks() { try { const response = await fetch(`https://openlibrary.org/search.json?q=${trendingQuery}&limit=${trendingLimit}&offset=${trendingStartIndex}` ); 
// const data = await response.json();

// if (data.docs && data.docs.length > 0) {
//   displayTrendingBooks(data.docs);
//   trendingStartIndex += trendingLimit;
// } else {
//   loadMoreBtn.style.display = "none";
// }

// } catch (error) { console.error("Error fetching trending books:", error); } }

// function displayTrendingBooks(books) { books.forEach((book) => { const bookDiv = document.createElement("div"); bookDiv.classList.add("book");

// const title = book.title || "Unknown Title";
// const author = book.author_name ? book.author_name.join(", ") : "Unknown Author";
// const cover = book.cover_i
//   ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
//   : "placeholder.jpg";

// bookDiv.innerHTML = `
//   <img src="${cover}" alt="${title}" onclick="openBookDetails('${book.key}')">
//   <h3 onclick="openBookDetails('${book.key}')">${title}</h3>
//   <p>${author}</p>
// `;

// trendingBooksContainer.appendChild(bookDiv);

// }); }

// function openBookDetails(bookKey) { const formattedKey = bookKey.replace("/works/", "");
// window.location.href = `book-details.html?id=${formattedKey}; `}

// // Initial load 
// document.addEventListener("DOMContentLoaded", () => { fetchTrendingBooks(); loadMoreBtn.addEventListener("click", fetchTrendingBooks); });


// change again
// trendingBooks.js (using Open Library API)

// const trendingBooksContainer = document.getElementById("book-container");
// const loadMoreBtn = document.getElementById("loadMore");
// let trendingStartIndex = 0;
// const trendingLimit = 10;

// // Simulated trending topic
// const trendingQuery = "bestsellers";

// async function fetchTrendingBooks() {
//   try {
//     const response = await fetch(
//       `https://openlibrary.org/search.json?q=${trendingQuery}&limit=${trendingLimit}&offset=${trendingStartIndex}`
//     );
//     const data = await response.json();

//     if (data.docs && data.docs.length > 0) {
//       displayTrendingBooks(data.docs);
//       trendingStartIndex += trendingLimit;
//     } else {
//       loadMoreBtn.style.display = "none";
//     }
//   } catch (error) {
//     console.error("Error fetching trending books:", error);
//   }
// }

// function displayTrendingBooks(books) {
//   books.forEach((book) => {
//     const bookDiv = document.createElement("div");
//     bookDiv.classList.add("book");

//     const title = book.title || "Unknown Title";
//     const author = book.author_name ? book.author_name.join(", ") : "Unknown Author";
//     const cover = book.cover_i
//       ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
//       : "https://via.placeholder.com/150";  // Use a placeholder image from a public URL

//     bookDiv.innerHTML = `
//       <img src="${cover}" alt="${title}" onclick="openBookDetails('${book.key}')">
//       <h3 onclick="openBookDetails('${book.key}')">${title}</h3>
//       <p>${author}</p>
//     `;

//     trendingBooksContainer.appendChild(bookDiv);
//   });
// }

// function openBookDetails(bookKey) {
//   if (!bookKey) return; // Early exit if no key is present
//   const formattedKey = bookKey.replace("/works/", "");
//   window.location.href = `book-details.html?id=${formattedKey}`; // Removed semicolon
// }

// // Initial load
// document.addEventListener("DOMContentLoaded", () => {
//   fetchTrendingBooks();
//   loadMoreBtn.addEventListener("click", fetchTrendingBooks);
// });


const trendingBooksContainer = document.getElementById("book-container");
const loadMoreBtn = document.getElementById("loadMore");
let trendingStartIndex = 0;
const trendingLimit = 10;

// Adjust query to get books more likely to be public domain
const trendingQuery = "classic literature";

async function fetchTrendingBooks() {
  try {
    const response = await fetch(
      `https://openlibrary.org/search.json?q=${trendingQuery}&has_fulltext=true&limit=${trendingLimit}&offset=${trendingStartIndex}`
    );
    const data = await response.json();

    if (data.docs && data.docs.length > 0) {
      // Filter for only public domain readable works
      const readableBooks = data.docs.filter(book => book.public_scan_b && book.ia);
      displayTrendingBooks(readableBooks);
      trendingStartIndex += trendingLimit;
    } else {
      loadMoreBtn.style.display = "none";
    }
  } catch (error) {
    console.error("Error fetching trending books:", error);
  }
}

function displayTrendingBooks(books) {
  if (!books.length) {
    trendingBooksContainer.innerHTML = "<p>No readable trending books available.</p>";
    loadMoreBtn.style.display = "none";
    return;
  }

  books.forEach((book) => {
    const bookDiv = document.createElement("div");
    bookDiv.classList.add("book");

    const title = book.title || "Unknown Title";
    const author = book.author_name ? book.author_name.join(", ") : "Unknown Author";
    const cover = book.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
      : "https://via.placeholder.com/150";

    bookDiv.innerHTML = `
      <img src="${cover}" alt="${title}" onclick="openBookDetails('${book.key}')">
      <h3 onclick="openBookDetails('${book.key}')">${title}</h3>
      <p>${author}</p>
    `;

    trendingBooksContainer.appendChild(bookDiv);
  });
}

function openBookDetails(bookKey) {
  if (!bookKey) return;
  const formattedKey = bookKey.replace("/works/", "");
  window.location.href = `book-details.html?id=${formattedKey}`;
}

// Initial load
document.addEventListener("DOMContentLoaded", () => {
  fetchTrendingBooks();
  loadMoreBtn.addEventListener("click", fetchTrendingBooks);
});