
// ======================================
// WEEK 10: TIME-BASED GREETING
// ======================================

const userName = prompt("What is your name?");

const currentHour = new Date().getHours();

let greeting;

if (currentHour < 12) {
    greeting = "Good morning";
} else if (currentHour < 18) {
    greeting = "Good afternoon";
} else {
    greeting = "Good evening";
}

console.log(`${greeting}, ${userName || "Guest"}!`);


// ======================================
// WEEK 10: AGE AND DAYS LIVED
// ======================================

const birthYear = Number(prompt("What year were you born?"));

const currentYear = new Date().getFullYear();

if (
    !Number.isInteger(birthYear) ||
    birthYear <= 0 ||
    birthYear > currentYear
) {
    console.log("Please enter a valid birth year.");
} else {
    const age = currentYear - birthYear;
    const daysLived = age * 365;

    console.log(`Your age is approximately ${age} years.`);
    console.log(`You have lived for approximately ${daysLived} days!`);

    if (age >= 18) {
        console.log("You are an adult.");
    } else {
        console.log("You are a minor.");
    }
}


// ======================================
// WEEK 11: DARK MODE TOGGLE
// ======================================

const themeButton = document.querySelector("#theme-button");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    const darkModeActive =
        document.body.classList.contains("dark-mode");

    if (darkModeActive) {
        themeButton.textContent = "☀️ Light Mode";
        console.log("Dark mode activated!");
    } else {
        themeButton.textContent = "🌙 Dark Mode";
        console.log("Dark mode deactivated!");
    }
});


// ======================================
// GUESTBOOK FORM
// ======================================

const guestbookForm = document.querySelector("#guestbook-form");

if (guestbookForm) {

    guestbookForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const visitorName = document
            .querySelector("#visitor-name")
            .value.trim();

        const visitorMessage = document
            .querySelector("#visitor-message")
            .value.trim();

        if (visitorName === "" || visitorMessage === "") {
            alert("Please enter your name and message.");
            return;
        }

        const messageContainer = document.querySelector(
            "#guestbook-messages"
        );

        const messageItem = document.createElement("div");
        messageItem.className = "message-item";

        const nameHeading = document.createElement("h3");
        nameHeading.textContent = visitorName;

        const messageParagraph = document.createElement("p");
        messageParagraph.textContent = visitorMessage;

        messageItem.appendChild(nameHeading);
        messageItem.appendChild(messageParagraph);

        messageContainer.appendChild(messageItem);

        guestbookForm.reset();

        alert("Thank you for signing my guestbook!");
    });
}


// ======================================
// WEEK 12: HOBBY ARRAY AND FOR LOOP
// ======================================

// Create an array containing hobbies and skills
const hobbies = [
    "Learning Web Development",
    "Playing Football",
    "Listening to Music",
    "Traveling",
    "Learning English",
    "Exploring Technology"
];

// Find the hobby list container in HTML
const listContainer = document.getElementById("hobby-list");

// Create an unordered list
const hobbyUl = document.createElement("ul");

// Use a for loop to display every hobby
for (let i = 0; i < hobbies.length; i++) {

    const li = document.createElement("li");

    li.textContent = hobbies[i];

    hobbyUl.appendChild(li);

    console.log(`Hobby ${i + 1}: ${hobbies[i]}`);
}

// Add the completed list to the webpage
listContainer.appendChild(hobbyUl);


// ======================================
// WEEK 12: OPTIONAL HOBBY IMAGE GALLERY
// ======================================

// Array containing four image URLs
const galleryImages = [
    "https://picsum.photos/id/1015/700/400",
    "https://picsum.photos/id/1018/700/400",
    "https://picsum.photos/id/1025/700/400",
    "https://picsum.photos/id/1035/700/400"
];

// Start with the first image
let currentIndex = 0;

// Find the gallery elements
const galleryImage = document.querySelector("#gallery-image");
const nextPhotoButton = document.querySelector("#next-photo");
const galleryCounter = document.querySelector("#gallery-counter");

// Listen for the Next Photo button click
nextPhotoButton.addEventListener("click", function() {

    // Move to the next image
    currentIndex++;

    // Return to the first image when the end is reached
    if (currentIndex >= galleryImages.length) {
        currentIndex = 0;
    }

    // Update the image on the webpage
    galleryImage.src = galleryImages[currentIndex];

    // Update the image counter
    galleryCounter.textContent =
        `Photo ${currentIndex + 1} of ${galleryImages.length}`;

    console.log(`Showing gallery photo ${currentIndex + 1}`);
});
