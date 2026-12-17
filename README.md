# 🧮 Mobile Calculator Website

A clean, responsive, dark-themed **Mobile Calculator** built with vanilla **HTML5**, **CSS3**, and **JavaScript**. Designed to feel like a native mobile calculator with full keyboard support, percentage calculations, and safe expression evaluation.

## ✨ Features

* **Responsive Dark UI:** iOS-inspired dark theme built with CSS Grid that scales cleanly across desktop and mobile screens.
* **Safe Arithmetic Evaluation:** Validates input characters before evaluation—no raw `eval()`—and handles division by zero gracefully (`Error` instead of `Infinity`/`NaN`).
* **Smart Input Handling:** Prevents multiple decimals in a single number (e.g., `1.2.3`), replaces consecutive operators (`++`, `*/`), supports decimal percentages (`5.5%`, `100+12.5%`), and cleans up floating-point noise.
* **Result Chaining:** Press an operator right after `=` to continue calculating with the previous result.
* **Keyboard Support:** Full desktop keyboard input (`0–9`, `+`, `-`, `*`, `/`, `%`, `.`, `Enter`/`=`, `Backspace`, `Escape`/`C`).
* **Accessible Markup:** Uses semantic HTML, `aria-label` attributes, a `readonly` display for copying results, and `:focus-visible` outlines.

## ⚙️ Getting Started

No build tools or dependencies are required—it runs directly in any modern browser.

### Steps

```bash
# Clone the repository
git clone https://github.com/CodeX0610/Calculator-Website.git

# Navigate into the project directory
cd Calculator-Website
```

Open `index.html` directly in your browser (or serve it locally with VS Code **Live Server**).

## ⌨️ Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `0–9`, `.` | Enter digits and decimal point |
| `+`, `-`, `*`, `/` | Basic arithmetic operators |
| `%` | Percentage |
| `Enter` or `=` | Calculate result |
| `Backspace` | Delete last character |
| `Escape` or `C` | Clear display |

## 🧑‍💻 Author

* **Satyajit Mazumder** ([CodeX0610](https://github.com/CodeX0610))

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch (`git checkout -b feature-xyz`)
3. Commit your changes
4. Open a Pull Request

## 📜 License

This project is licensed under the [MIT License](LICENSE).