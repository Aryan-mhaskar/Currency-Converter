
# 💱 Currency Converter

A responsive Currency Converter application built using React.js and Tailwind CSS. This application allows users to convert amounts between different currencies using exchange rate data.

## 📸 Screenshots

![Currency Converter](./screenshots/currency-converter.png)

## 🚀 Features

- Convert between multiple currencies.
- Fetch currency exchange rates using an API.
- Swap source and target currencies.
- Select currencies from dropdown menus.
- Responsive user interface.
- Reusable InputBox component.
- Custom React Hook for fetching currency information.

## 🛠️ Technologies Used

- React.js
- JavaScript
- Tailwind CSS
- Vite
- React Hooks (useState, useEffect, useCallback, useId)
- Currency Exchange Rate API

## 📂 Project Structure

```text
src/
├── components/
│   ├── InputBox.jsx
│   └── index.js
├── hooks/
│   └── useCurrencyInfo.js
├── App.jsx
├── main.jsx
└── index.css
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Aryan-mhaskar/Currency-Converter.git
```

### 2. Navigate to the project directory

```bash
cd Currency-Converter
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in browser

```text
http://localhost:5173
```

## 📖 How to Use

1. Enter the amount you want to convert.
2. Select the source currency.
3. Select the target currency.
4. Click the **Swap** button to switch currencies.
5. Click the **Convert** button to get the converted amount.

## 🎯 Learning Outcomes

- Understanding React functional components.
- Managing state using `useState`.
- Handling side effects using `useEffect`.
- Understanding function memoization using `useCallback`.
- Using `useId` to generate unique IDs.
- Creating reusable components.
- Building custom React Hooks.
- Fetching API data.
- Styling components using Tailwind CSS.

## 👨‍💻 Author

**Aryan Mhaskar**

---

⭐ If you like this project, don't forget to give it a star!
