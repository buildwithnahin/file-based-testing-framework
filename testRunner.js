/**
 * Test Runner - Reads testCases.txt and validates login function
 * This script automatically parses the text file and runs tests
 */

const fs = require('fs');
const login = require('./login');

// ANSI color codes for console output
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    cyan: '\x1b[36m',
    bold: '\x1b[1m'
};

/**
 * Parse test cases from text file
 */
function parseTestCases(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    const testCases = [];
    
    let currentTest = {};
    
    for (let line of lines) {
        line = line.trim();
        
        // Test case title
        if (line.startsWith('Test Case')) {
            if (currentTest.title) {
                testCases.push(currentTest);
            }
            currentTest = { title: line };
        }
        // Input line
        else if (line.startsWith('Input:')) {
            const inputStr = line.replace('Input:', '').trim();
            
            // Parse username and password
            const usernameMatch = inputStr.match(/username=([^,]*)/);
            const passwordMatch = inputStr.match(/password=([^,]*)/);
            
            currentTest.username = usernameMatch ? usernameMatch[1].trim() : '';
            currentTest.password = passwordMatch ? passwordMatch[1].trim() : '';
        }
        // Expected output
        else if (line.startsWith('Expected:')) {
            currentTest.expected = line.replace('Expected:', '').trim();
        }
    }
    
    // Push last test case
    if (currentTest.title) {
        testCases.push(currentTest);
    }
    
    return testCases;
}

/**
 * Run all test cases and display results
 */
function runTests() {
    console.log(`\n${colors.cyan}${colors.bold}═══════════════════════════════════════════════════${colors.reset}`);
    console.log(`${colors.cyan}${colors.bold}    LOGIN VALIDATION TEST RUNNER${colors.reset}`);
    console.log(`${colors.cyan}${colors.bold}═══════════════════════════════════════════════════${colors.reset}\n`);
    
    try {
        const testCases = parseTestCases('./testCases.txt');
        
        console.log(`${colors.yellow}Reading test cases from: testCases.txt${colors.reset}`);
        console.log(`${colors.yellow}Total test cases found: ${testCases.length}${colors.reset}\n`);
        
        let passed = 0;
        let failed = 0;
        
        testCases.forEach((testCase, index) => {
            const result = login(testCase.username, testCase.password);
            const isPassing = result === testCase.expected;
            
            if (isPassing) {
                console.log(`${colors.green}✓ PASS${colors.reset} ${testCase.title}`);
                console.log(`  Input: username="${testCase.username}", password="${testCase.password}"`);
                console.log(`  Expected: "${testCase.expected}" | Got: "${result}"\n`);
                passed++;
            } else {
                console.log(`${colors.red}✗ FAIL${colors.reset} ${testCase.title}`);
                console.log(`  Input: username="${testCase.username}", password="${testCase.password}"`);
                console.log(`  Expected: "${testCase.expected}" | Got: "${result}"\n`);
                failed++;
            }
        });
        
        // Summary
        console.log(`${colors.cyan}${colors.bold}═══════════════════════════════════════════════════${colors.reset}`);
        console.log(`${colors.bold}TEST SUMMARY:${colors.reset}`);
        console.log(`${colors.green}Passed: ${passed}${colors.reset}`);
        console.log(`${colors.red}Failed: ${failed}${colors.reset}`);
        console.log(`Total: ${testCases.length}`);
        console.log(`${colors.cyan}${colors.bold}═══════════════════════════════════════════════════${colors.reset}\n`);
        
        // Exit with appropriate code
        process.exit(failed > 0 ? 1 : 0);
        
    } catch (error) {
        console.error(`${colors.red}Error reading or parsing test cases:${colors.reset}`, error.message);
        process.exit(1);
    }
}

// Run tests
runTests();
