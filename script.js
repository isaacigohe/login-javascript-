// Getting elements from HTML 
var form = document.getElementById("userForm");
var greeting = document.getElementById("greeting");
var ageinmonths = document.getElementById("ageinmonths"); 
var adultmessage = document.getElementById("adultmessage"); 
var quotes = document.getElementById("quotes"); 

// Function for calculate months
function calculateMonths(age) {
    var months = age * 12;
    return months;
}

// Function for display data on page 
function displayData() {
    var name = localStorage.getItem("name");
    var age = localStorage.getItem("age");

    // Displaying Greeting Message 
    greeting.innerHTML = `Hello ${name}! Welcome to your page`;

    // Displaying age in months
    var monthsCalculated = calculateMonths(age);
    ageinmonths.innerHTML = `Did you know? You are approximately ${monthsCalculated} months old!`;

    // Conditional Logic for adult content
    if (age >= 18) {
        adultmessage.innerHTML = "You are an adult! You can access adult content.";
        adultmessage.style.color = "green";
    } else {
        adultmessage.innerHTML = "You are still young! You are too young for adult content.";
        adultmessage.style.color = "red";
    }

    // Displaying motivational quotes using a loop
    quotes.innerHTML = ""; // Clear previous quotes
    for (var i = 0; i < 5; i++) {
        var quoteParagraph = document.createElement("p");
        quoteParagraph.textContent = "Keep going! You're doing great with JavaScript!";
        quotes.appendChild(quoteParagraph);
    }
}

// Form submit event 
form.addEventListener("submit", function (event) {
    event.preventDefault(); // Stop the page from reloading

    var nameInput = document.getElementById("name").value; // Getting the name from the input box
    var ageInput = document.getElementById("age").value; // Getting the age from the input box

    // Storing data in localStorage 
    localStorage.setItem("name", nameInput);
    localStorage.setItem("age", ageInput);

    displayData(); // Call the function to update the page!

    // Clear the form inputs after submission
    document.getElementById("userForm").reset();
});

// When the page loads, check if there's saved data
window.onload = function() {
    var storedName = localStorage.getItem("name");
    var storedAge = localStorage.getItem("age");

    if (storedName && storedAge) {
        displayData(); // If data exists, show it right away!
    }
};


