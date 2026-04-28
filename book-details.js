// // Get the book ID from URL parameters
// const urlParams = new URLSearchParams(window.location.search);
// const bookId = urlParams.get("id");

// // DOM elements
// const titleEl = document.getElementById("book-title");
// const authorEl = document.getElementById("book-author");
// const coverEl = document.getElementById("book-cover");
// const descEl = document.getElementById("book-description");
// const readLink = document.getElementById("read-link");

// // Fetch book details using Open Library API
// async function loadBookDetails() {
//     if (!bookId) {
//         titleEl.textContent = "Book ID not found in URL.";
//         return;
//     }

//     try {
//         const res = await fetch(`https://openlibrary.org/works/${bookId}.json`);
//         const data = await res.json();

//         // Set title and description
//         titleEl.textContent = data.title || "No Title";
//         descEl.textContent = (data.description?.value || data.description || "No description available.");

//         // Set author
//         if (data.authors && data.authors.length > 0) {
//             const authorKey = data.authors[0].author.key;
//             const authorRes = await fetch(`https://openlibrary.org${authorKey}.json`);
//             const authorData = await authorRes.json();
//             authorEl.textContent = `by ${authorData.name}`;
//         }

//         // Set cover
//         if (data.covers && data.covers.length > 0) {
//             coverEl.src = `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg`;
//         } else {
//             coverEl.src = "placeholder.jpg";
//         }

//         // Read Now link if available
//         readLink.href = `https://openlibrary.org/works/${bookId}/read`;

//     } catch (error) {
//         console.error("Error fetching book details:", error);
//         titleEl.textContent = "Failed to load book details.";
//     }
// }

// // Text to speech function
// function speakDescription() {
//     const text = descEl.textContent;
//     const speech = new SpeechSynthesisUtterance(text);
//     speech.lang = "en-US";
//     speech.rate = 1;
//     speech.pitch = 1;
//     window.speechSynthesis.speak(speech);
// }

// loadBookDetails();






 //2nd change
// const bookId = new URLSearchParams(window.location.search).get("id");

// if (bookId) {
//   fetch(`https://openlibrary.org/works/${bookId}.json`)
//     .then(res => res.json())
//     .then(data => {
//       document.getElementById("book-title").innerText = data.title;

//       const description = data.description 
//         ? (typeof data.description === 'string' ? data.description : data.description.value) 
//         : "No description available.";
//       document.getElementById("book-description").innerText = description;

//       if (data.covers && data.covers.length > 0) {
//         document.getElementById("book-cover").src = `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg`;
//       } else {
//         document.getElementById("book-cover").alt = "No cover available";
//       }

//       document.getElementById("read-link").href = `https://openlibrary.org/works/${bookId}`;
//     })
//     .catch(err => {
//       console.error("Failed to load book details:", err);
//     });
// }

// function speakDescription() {
//   const description = document.getElementById("book-description").innerText;
//   if (!description) {
//     alert("No text to read.");
//     return;
//   }

//   const utterance = new SpeechSynthesisUtterance(description);
//   utterance.lang = "en-US";
//   utterance.rate = 1;
//   utterance.pitch = 1;
//   window.speechSynthesis.speak(utterance);
// }









// document.addEventListener("DOMContentLoaded", () => {
//     const params = new URLSearchParams(window.location.search);
//     const bookId = params.get("id");
  
//     if (!bookId) {
//       document.getElementById("book-details").innerHTML = "<p>Book ID not found.</p>";
//       return;
//     }
  
//     fetch(`https://openlibrary.org/works/${bookId}.json`)
//       .then(res => res.json())
//       .then(data => {
//         const title = data.title || "No Title";
//         const description = typeof data.description === 'string' ? data.description :
//                             data.description?.value || "No Description Available.";
//         const coverId = data.covers?.[0];
//         const coverImage = coverId 
//           ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg` 
//           : "https://via.placeholder.com/200x300?text=No+Cover";
  
//         const authors = data.authors?.map(a => a.author.key) || [];
  
//         Promise.all(
//           authors.map(key =>
//             fetch(`https://openlibrary.org${key}.json`)
//               .then(res => res.json())
//               .then(authorData => authorData.name)
//           )
//         ).then(authorNames => {
//           const authorText = authorNames.join(", ") || "Unknown Author";
          
//           const bookDiv = document.getElementById("book-details");
//           bookDiv.innerHTML = `
//             <h1>${title}</h1>
//             <img src="${coverImage}" alt="${title} Cover" />
//             <p><strong>Author:</strong> ${authorText}</p>
//             <div class="description"><strong>Description:</strong><p>${description}</p></div>
//           `;
  
//           // Embed book reader using Internet Archive
//           const archiveEmbedId = data?.lending_identifier || data?.ia?.[0];
  
//           if (archiveEmbedId) {
//             const iframe = document.createElement("iframe");
//             iframe.src = `https://archive.org/embed/${archiveEmbedId}`;
//             bookDiv.appendChild(iframe);
//           } else {
//             const notice = document.createElement("p");
//             notice.innerHTML = "This book is not currently available to read online.";
//             bookDiv.appendChild(notice);
//           }
//         });
//       })
//       .catch(err => {
//         console.error("Error loading book:", err);
//         document.getElementById("book-details").innerHTML = "<p>Error loading book details.</p>";
//       });
//   });







//changed again

// document.addEventListener("DOMContentLoaded", () => {
//     const urlParams = new URLSearchParams(window.location.search);
//     const bookId = urlParams.get("id");

//     if (bookId) {
//         fetch(`https://openlibrary.org/works/${bookId}.json`)
//             .then(res => res.json())
//             .then(data => {
//                 document.getElementById("book-title").textContent = data.title;
//                 document.getElementById("book-author").textContent = (data.authors && data.authors.length > 0) 
//                     ? "Author ID: " + data.authors[0].author.key.replace("/authors/", "") 
//                     : "Unknown";

//                 document.getElementById("book-description").textContent = 
//                     typeof data.description === "object" ? data.description.value : (data.description || "No description available.");

//                 if (data.ebooks && data.ebooks.length > 0) {
//                     const ebook = data.ebooks[0];
//                     document.getElementById("book-reader").innerHTML = `
//                         <iframe src="https://archive.org/embed/${ebook.archive_id}" width="100%" height="600px"></iframe>`;
//                 }
//             })
//             .catch(err => {
//                 document.getElementById("book-title").textContent = "Book not found.";
//                 console.error("Error loading book:", err);
//             });
//     }
// });

// function speakText() {
//     let text = document.getElementById("book-description").innerText;
//     if (!text) return;
//     let speech = new SpeechSynthesisUtterance(text);
//     speech.lang = "en-US";
//     window.speechSynthesis.speak(speech);
// }



document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const bookId = params.get("id");
    if (!bookId) return;

    const detailsContainer = document.querySelector(".book-header");
    const readingContainer = document.querySelector(".book-reader");
    const reviewsContainer = document.getElementById("reviews-list"); // Make sure this is the correct ID in your HTML
    const reviewForm = document.getElementById("review-form");

    // Fetch book details
    fetch(`https://openlibrary.org/works/${bookId}.json`)
      .then(res => res.json())
      .then(book => {
        const title = book.title || "No Title";
        const description = typeof book.description === "string"
          ? book.description
          : book.description?.value || "No description available.";
        const authors = book.authors ? book.authors.map(a => a.author.key.split("/").pop()) : [];

        detailsContainer.innerHTML = `
          <h1>${title}</h1>
          <h3>Author(s): ${authors.join(", ")}</h3>
          <p>${description}</p>
        `;

        // Fetch readable content
        fetch(`https://openlibrary.org/works/${bookId}/editions.json?limit=1`)
          .then(res => res.json())
          .then(data => {
            const edition = data.entries[0];
            if (edition && edition.ocaid) {
              const ocaid = edition.ocaid;
              readingContainer.innerHTML = `
                <iframe src="https://archive.org/stream/${ocaid}?ui=embed#mode/2up" width="100%" height="600" frameborder="0"></iframe>
                <button id="read-button">Read Aloud</button>
              `;

              document.getElementById("read-button").addEventListener("click", () => {
                const utterance = new SpeechSynthesisUtterance(description);
                window.speechSynthesis.speak(utterance);
              });
            } else {
              readingContainer.innerHTML = "<p>This book is not available to read online.</p>";
            }
          });
      });

    // Handle review form submission
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("username").value;
      const review = document.getElementById("review-text").value;
      const rating = document.getElementById("rating").value;

      if (!name || !review) return alert("Please fill out all fields");

      const newReview = { name, review, rating, timestamp: new Date().toISOString() };
      const reviews = JSON.parse(localStorage.getItem(`reviews_${bookId}`)) || [];
      reviews.push(newReview);
      localStorage.setItem(`reviews_${bookId}`, JSON.stringify(reviews));

      // Reset form fields
      document.getElementById("username").value = "";
      document.getElementById("review-text").value = "";
      document.getElementById("rating").value = "5";

      loadReviews(); // Reload reviews after submission
    });

    // Function to load reviews from localStorage
    function loadReviews() {
      const reviews = JSON.parse(localStorage.getItem(`reviews_${bookId}`)) || [];
      console.log(reviews); // Debugging line

      // Ensure reviewsContainer exists before setting innerHTML
      if (reviewsContainer) {
        reviewsContainer.innerHTML = reviews.map(r => `
          <div class="review">
            <strong>${r.name}</strong> <span class="rating">${"★".repeat(r.rating)}</span>
            <p>${r.review}</p>
          </div>
        `).join("");
      } else {
        console.error('Reviews container not found');
      }
    }

    loadReviews(); // Initial load of reviews when the page loads
});

