
// ======================================
// WEEK 10: TIME-BASED PERSONALIZED GREETING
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
// WEEK 10: AGE AND DAYS LIVED VERIFICATION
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

    console.log(
        `You have lived for approximately ${daysLived} days!`
    );

    if (age >= 18) {
        console.log("You are an adult.");
    } else {
        console.log("You are a minor.");
    }
}


// ======================================
// WEEK 11: DARK MODE TOGGLE
// ======================================

// Find the dark mode button
const themeButton = document.querySelector("#theme-button");

// Listen for a click event
themeButton.addEventListener("click", function() {

    // Toggle the dark-mode class on the body
    document.body.classList.toggle("dark-mode");

    // Check whether dark mode is active
    const darkModeActive = document.body.classList.contains("dark-mode");

    // Change button text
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
