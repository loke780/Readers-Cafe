document.addEventListener("DOMContentLoaded", () => {
    const bookId = new URLSearchParams(window.location.search).get("id");
    if (bookId) {
        fetchBookDetails(bookId);
    } else {
        document.body.innerHTML = "<p>Book ID is missing!</p>";
    }
});

function fetchBookDetails(bookId) {
    fetch(`https://www.googleapis.com/books/v1/volumes/${bookId}`)
        .then(res => res.json())
        .then(data => {
            const info = data.volumeInfo;
            document.getElementById("book-title").textContent = info.title || "No Title";
            document.getElementById("book-authors").textContent = `By: ${info.authors?.join(", ") || "Unknown"}`;
            document.getElementById("book-thumbnail").src = info.imageLinks?.thumbnail || "";
            document.getElementById("book-description").textContent = info.description || "No description available.";
            document.getElementById("book-rating").textContent = `Rating: ${info.averageRating || "N/A"} / 5`;
        })
        .catch(err => {
            console.error("Error fetching book details:", err);
            document.body.innerHTML = "<p>Failed to load book details.</p>";
        });
}

function speakText() {
    const text = document.getElementById("book-description").textContent;
    if (!text) {
        alert("No description available to read.");
        return;
    }
    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 1;
    speech.pitch = 1;
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
}

function goBack() {
    window.history.back();
}