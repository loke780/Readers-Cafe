document.addEventListener("DOMContentLoaded", () => {
    const categoryContainer = document.querySelector(".category-container");

    const categories = [
        { name: "Fiction", description: "Explore fictional stories", query: "fiction" },
        { name: "Mystery", description: "Uncover thrilling mysteries", query: "mystery" },
        { name: "Science", description: "Learn about science and technology", query: "science" },
        { name: "Fantasy", description: "Dive into magical worlds", query: "fantasy" },
        { name: "Kids", description: "For the kids to learn and fun", query: "kids" }
    ];

    // Create results section and insert it after categories
    const categoryResultsSection = document.createElement("section");
    categoryResultsSection.id = "category-results";
    categoryResultsSection.style.display = "none";
    categoryContainer.parentNode.insertBefore(categoryResultsSection, categoryContainer.nextSibling);

    // Render category cards
    categories.forEach(category => {
        const categoryCard = document.createElement("div");
        categoryCard.classList.add("category-card");

        categoryCard.innerHTML = `
            <h3>${category.name}</h3>
            <p>${category.description}</p>
            <button class="category-btn" data-query="${category.query}">
                Browse ${category.name}
            </button>
        `;

        categoryContainer.appendChild(categoryCard);

        categoryCard.querySelector("button").addEventListener("click", (event) => {
            event.preventDefault();
            const categoryQuery = event.target.getAttribute("data-query");
            fetchBooksByCategory(categoryQuery, category.name);
        });
    });

    // Fetch books from OpenLibrary
    function fetchBooksByCategory(category, categoryName) {
        const url = `https://openlibrary.org/search.json?subject=${category}&limit=10`;

        fetch(url)
            .then(response => response.json())
            .then(data => displayBooks(data.docs, categoryName))
            .catch(error => console.error("Error fetching books:", error));
    }

    // Display books
    function displayBooks(books, categoryName) {
        categoryResultsSection.innerHTML = `
            <h2>Books in ${categoryName}</h2>
            <div id="category-books"></div>
            <button id="backToCategories">Back to Categories</button>
        `;

        const booksContainer = document.getElementById("category-books");

        books.forEach(book => {
            const bookCard = document.createElement("div");
            bookCard.classList.add("book-card");

            const title = book.title || "Untitled";
            const author = book.author_name ? book.author_name.join(", ") : "Unknown Author";
            const cover = book.cover_i 
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : "default-book.jpg";

            bookCard.innerHTML = `
                <img src="${cover}" alt="${title}">
                <h3>${title}</h3>
                <p>By ${author}</p>
                <div class="rating">⭐⭐⭐⭐⭐</div>
                <a href="book-details.html?id=${book.key.replace('/works/', '')}" class="book-btn">Read More</a>
            `;

            booksContainer.appendChild(bookCard);
        });

        // Hide categories, show results
        categoryContainer.style.display = "none";
        categoryResultsSection.style.display = "block";

        // Back button
        document.getElementById("backToCategories").addEventListener("click", () => {
            categoryResultsSection.style.display = "none";
            categoryContainer.style.display = "grid"; // grid layout for categories
        });
    }
});
