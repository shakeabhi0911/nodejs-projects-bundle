const prompt = require("prompt-sync")();

function validateEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
}

function validatePhone(phone) {
    return /^\d{10}$/.test(phone);
}

let email;

while (true) {
    email = prompt("Enter Email: ");

    if (validateEmail(email)) {
        break;
    }

    console.log("Invalid Email. Try Again.");
}

let phone;

while (true) {
    phone = prompt("Enter Phone Number: ");

    if (validatePhone(phone)) {
        break;
    }

    console.log("Invalid Phone Number. Enter 10 digits only.");
}

console.log("\nValidation Successful!");
console.log("Email:", email);
console.log("Phone:", phone);