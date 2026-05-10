# 🔐 Password Generator

A modern and responsive **Password Generator** built using **HTML, CSS, and JavaScript** with a clean Glassmorphism UI and scalable JavaScript logic.

---

## ✨ Features

- Generate secure random passwords
- Adjustable password length using slider
- Include:
  - Uppercase Letters
  - Lowercase Letters
  - Numbers
  - Symbols
- One-click copy to clipboard
- Responsive UI for all devices
- Modern Glassmorphism design
- Smooth hover and transition effects

---

## 🛠️ Tech Stack

- **HTML5**
- **CSS3**
- **JavaScript (ES6)**

---

## 📂 Project Structure

```bash
Password-Generator/
│
├── index.html
├── style.css
└── script.js
```

---

## 🚀 How It Works

1. Select password length using the slider.
2. Choose character types:
   - Uppercase
   - Lowercase
   - Numbers
   - Symbols
3. Click on **Generate Password**.
4. Copy the generated password using the copy icon.

---

## 💡 Concepts Used

### HTML
- Semantic structure
- Accessibility attributes
- Data attributes (`data-char-type`)

### CSS
- CSS Variables (`:root`)
- Flexbox
- Glassmorphism UI
- Responsive Design
- Hover & Active animations

### JavaScript
- `querySelectorAll()`
- DOM Manipulation
- Random password generation
- Clipboard API
- Loop-based scalable logic
- Object mapping approach

---

## 🔐 Password Generation Logic

```js
const randomIndex = Math.floor(Math.random() * pool.length);
password += pool[randomIndex];
```

The application creates a character pool based on selected options and randomly picks characters from that pool.

---

## ✅ Best Practices Applied

- DRY Principle (Don't Repeat Yourself)
- Scalable code structure
- Modern Clipboard API
- Clean UI/UX
- Responsive layout
- Validation handling

---

## 📸 Preview

Add your project screenshot here.

```md
![Project Preview](preview.png)
```

---

## 👩‍💻 Author

**Sakshi Hanwat**

Final Year B.Tech Student | Aspiring Java Backend Developer

---

## ⭐ Future Improvements

- Password strength indicator
- Dark/Light theme toggle
- Generate history
- Save passwords locally
- Custom theme colors
