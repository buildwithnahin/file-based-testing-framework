/**
 * Jest Unit Tests for Login Function
 * Standard Jest-based testing approach
 */

const login = require('./login');

describe('Login Validation Tests', () => {
    test('Valid login credentials', () => {
        expect(login("admin", "1234")).toBe("Login Successful");
    });

    test('Invalid password', () => {
        expect(login("admin", "wrong")).toBe("Invalid Credentials");
    });

    test('Invalid username', () => {
        expect(login("user", "1234")).toBe("Invalid Credentials");
    });

    test('Empty username', () => {
        expect(login("", "1234")).toBe("Empty Fields");
    });

    test('Empty password', () => {
        expect(login("admin", "")).toBe("Empty Fields");
    });

    test('Both fields empty', () => {
        expect(login("", "")).toBe("Empty Fields");
    });

    test('Wrong username and password', () => {
        expect(login("hacker", "9999")).toBe("Invalid Credentials");
    });

    test('Case sensitive username', () => {
        expect(login("Admin", "1234")).toBe("Invalid Credentials");
    });

    test('Case sensitive password', () => {
        expect(login("admin", "1234a")).toBe("Invalid Credentials");
    });

    test('Special characters in username', () => {
        expect(login("admin@123", "1234")).toBe("Invalid Credentials");
    });
});
