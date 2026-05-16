# CLI Input Validation Analysis

## Objective
Validate email and phone number inputs using regular expressions.

---

## Run Project

Install dependencies:

npm install

Run:

node app.js

---

## Validation Logic

### Email Regex

/\S+@\S+\.\S+/

Checks:
- Contains @
- Contains domain
- No empty spaces

### Phone Validation

/^\d{10}$/

Checks:
- Only digits
- Exactly 10 numbers

---

## Strengths

- Simple
- Fast
- Beginner friendly

---

## Limitations

- Email regex not fully RFC compliant
- International phone formats unsupported

---

## Improvements

- Stronger regex
- Country code support
- Better error messages
- Retry limits

---

## Conclusion

The validation system improves data integrity by preventing invalid inputs before processing.