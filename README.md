# Login Testing Lab 🧪

Simple login validation system with text file-based testing.

## 📁 Files

- **login.js** - Login validation function
- **testCases.txt** - Test cases in plain text format
- **testRunner.js** - Reads text file and runs tests
- **loginTest.js** - Jest unit tests
- **package.json** - Dependencies

## 🚀 How It Works

### Option 1: Text File Testing (Custom)
আপনি `testCases.txt` file এ test cases লিখবেন, program automatically সেটা পড়ে validate করবে।

```bash
npm run test:file
```

### Option 2: Jest Testing (Standard)
Traditional Jest-based unit testing.

```bash
npm test
```

### Option 3: Both
Run both text file tests and Jest tests.

```bash
npm run test:both
```

## 📝 Test Case Format

`testCases.txt` এ এই format এ লিখবেন:

```
Test Case 1: Valid Login
Input: username=admin, password=1234
Expected: Login Successful

Test Case 2: Invalid Password
Input: username=admin, password=wrong
Expected: Invalid Credentials
```

## ✅ Expected Outputs

- **"Login Successful"** - username=admin, password=1234
- **"Invalid Credentials"** - wrong username or password
- **"Empty Fields"** - empty username or password

## 🎯 How to Use

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Edit testCases.txt
আপনার test cases লিখুন `testCases.txt` file এ।

### Step 3: Run Tests
```bash
npm run test:file
```

### Step 4: View Results
Console এ pass/fail results দেখবেন:

```
✓ PASS Test Case 1: Valid Login
✗ FAIL Test Case 2: Invalid Password
```

## 📊 Sample Output

```
═══════════════════════════════════════════════════
    LOGIN VALIDATION TEST RUNNER
═══════════════════════════════════════════════════

Reading test cases from: testCases.txt
Total test cases found: 10

✓ PASS Test Case 1: Valid Login
  Input: username="admin", password="1234"
  Expected: "Login Successful" | Got: "Login Successful"

✓ PASS Test Case 2: Invalid Password
  Input: username="admin", password="wrong"
  Expected: "Invalid Credentials" | Got: "Invalid Credentials"

═══════════════════════════════════════════════════
TEST SUMMARY:
Passed: 10
Failed: 0
Total: 10
═══════════════════════════════════════════════════
```

## 🔧 Modify Test Cases

শুধু `testCases.txt` edit করুন, কোন code change লাগবে না!

```
Test Case 11: Your Custom Test
Input: username=youruser, password=yourpass
Expected: Invalid Credentials
```

তারপর run করুন:
```bash
npm run test:file
```

## 💡 Tips

- Text file এ যত ইচ্ছা test case add করতে পারবেন
- Format maintain করুন (Test Case X, Input:, Expected:)
- username= এবং password= এর পরে comma দিয়ে separate করুন
- Expected output exactly match করতে হবে

---

**Happy Testing!** 🎉
