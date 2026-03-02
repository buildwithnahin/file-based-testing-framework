/**
 * Simple Login Validation Function
 * This is a basic login validator with hardcoded credentials
 */

function login(username, password) {
    // Check for empty fields
    if (username === "" || password === "") {
        return "Empty Fields";
    }
    
    // Check for valid credentials
    if (username === "admin" && password === "1234") {
        return "Login Successful";
    }
    
    // Invalid credentials
    return "Invalid Credentials";
}

module.exports = login;
