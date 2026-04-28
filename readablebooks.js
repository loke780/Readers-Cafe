document.addEventListener("DOMContentLoaded", fetchReadableBooks);

async function fetchReadableBooks() {
    const container = document.getElementById("readable-book-container");
    const query = "classic literature";
    const url = `https://openlibrary.org/search.json?q=${query}&has_fulltext=true&limit=10`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        data.docs.forEach(book => {
            const title = book.title;
            const author = book.author_name ? book.author_name.join(", ") : "Unknown Author";
            const coverId = book.cover_i;
            const workKey = book.key;

            const bookDiv = document.createElement("div");
            bookDiv.className = "book";

            bookDiv.innerHTML = `
                <img src="https://covers.openlibrary.org/b/id/${coverId}-M.jpg" alt="${title}" />
                <h3>${title}</h3>
                <p>${author}</p>
                <button onclick="loadOpenLibraryText('${workKey}')">Read Book</button>
            `;

            container.appendChild(bookDiv);
        });
    } catch (err) {
        console.error("Error fetching readable books: ", err);
    }
}

async function loadOpenLibraryText(workKey) {
    const textContainer = document.getElementById("openlibrary-book-text");
    textContainer.innerHTML = "Loading book content...";

    try {
        const res = await fetch(`https://openlibrary.org${workKey}.json`);
        const data = await res.json();

        const description = data.description 
            ? (typeof data.description === "string" ? data.description : data.description.value)
            : "No readable content available.";

        textContainer.innerHTML = `<p>${description}</p>`;

    } catch (err) {
        console.error("Error loading book content:", err);
        textContainer.innerHTML = "Failed to load book content.";
    }
}

// Text-to-Speech
function speakOpenLibraryText() {
    const text = document.getElementById("openlibrary-book-text").innerText;
    if (!text) {
        alert("No book content available to read.");
        return;
    }

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
}