const form = document.getElementById("applicationForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");

const message = document.getElementById("message");


form.addEventListener("submit", function(event) {

    // Stop the page from refreshing
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const age = Number(ageInput.value);


    // Check name
    if (name === "") {

        message.textContent = "Please enter your name.";
        message.style.color = "red";

        return;
    }


    // Check email
    if (email === "") {

        message.textContent = "Please enter your email.";
        message.style.color = "red";

        return;
    }


    // Check age
    if (age === 0 || age < 0) {

        message.textContent = "Please enter a valid age.";
        message.style.color = "red";

        return;
    }


    // Eligibility
    if (age < 18) {

        message.textContent =
            "Sorry " + name + ", you are not eligible. Minimum age is 18.";

        message.style.color = "red";

        return;
    }


    // Successful application
    message.textContent =
        "Application submitted successfully! Welcome, " + name + ".";

    message.style.color = "green";

});