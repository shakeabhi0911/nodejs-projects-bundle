const fs = require("fs");
const prompt = require("prompt-sync")();

const FILE = "passwords.json";

function loadPasswords() {
    return JSON.parse(fs.readFileSync(FILE));
}

function savePasswords(data) {
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

function addPassword() {
    const source = prompt("Enter Source Name: ");
    const username = prompt("Enter Username: ");
    const password = prompt("Enter Password: ");

    const data = loadPasswords();

    data.push({ source, username, password });

    savePasswords(data);

    console.log("Password Saved Successfully!");
}

function retrievePassword() {
    const source = prompt("Enter Source Name to Search: ");

    const data = loadPasswords();

    const result = data.find(item =>
        item.source.toLowerCase() === source.toLowerCase()
    );

    if (result) {
        console.log("\nCredentials Found:");
        console.log("Username:", result.username);
        console.log("Password:", result.password);
    } else {
        console.log("No password found for this source.");
    }
}

while (true) {

    console.log("\n=== PASSWORD MANAGER ===");
    console.log("1. Add Password");
    console.log("2. Retrieve Password");
    console.log("3. Exit");

    const choice = prompt("Enter Choice: ");

    if (choice === "1") {
        addPassword();
    }
    else if (choice === "2") {
        retrievePassword();
    }
    else if (choice === "3") {
        console.log("Exiting Program...");
        break;
    }
    else {
        console.log("Invalid Choice");
    }
}