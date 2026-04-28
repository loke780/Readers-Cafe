document.getElementById("review-form").addEventListener("submit",function(event){
    event.preventDefault();

    let username = document.getElementById("uername").value.trim();
    let reviewText = document.getElementById("review-text").value.trim();

    if(username && reviewText)
    {
        let review ={
            name : username,
            text : reviewText,
            date: new
            Date().toLocaleDateString() 
        };

        let reviews =JSON.parse(localStorage.getItem(reviews)) || [];
        reviews.push(review);

        localStorage.setItem("reviews",JSON.stringify(reviews));

        displayReviews();

        document.getElementById("review-form").reset();       
    }
});

function displayReviews(){
    let reviewsContainer = document.getElementById("reviews-container");
    reviewsContainer.innerHTML = " ";

    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

    reviews.forEach(review => {
        let reviewDiv = document.createElement("div");
        reviewDiv.classList.add("review");

        reviewDiv.innerHTML =  
        `<h4>${review.name}</h4>
        <p>${review.text}</p>
        <small>${review.date}</small> `;

        reviewsContainer.appendChild(reviewDiv);

    });
}

document.addEventListener("DOMContentLoaded",displayReviews);

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (event) {
        event.preventDefault();
        const targetSection = document.querySelector(this.getAttribute("href"));
        targetSection.scrollIntoView({ behavior: "smooth" });
    });
});