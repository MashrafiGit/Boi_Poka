# 📚 Boi Poka – Book Reading & Tracking App

🔗 **Live Demo:** https://boi-poka-gilt.vercel.app/

---

## 📌 Overview

**Boi Poka** is a responsive **React-based book management and reading tracker application**, built as a practice project after learning **React fundamentals**.

The application allows users to:

- Browse a collection of books  
- View detailed information for each book  
- Mark books as **Read** or add them to a **Wishlist**  
- View and sort reading lists  
- Visualize reading progress using charts  

This project focuses on understanding **React core concepts**, **client-side routing**, **state management**, and **localStorage-based persistence**, without using any backend or database.

💡 This is my **first complete project built with React**, following several earlier projects made using **Vanilla JavaScript**.

---

## 🛠 Tech Stack

- React (with Vite)  
- React Router DOM  
- Tailwind CSS  
- DaisyUI  
- Recharts (for data visualization)  
- LocalStorage (for data persistence)  
- React Icons  
- React Toastify  

---

## 🎨 Design & Development Concepts

- Component-based architecture  
- Client-side routing with nested routes  
- Route loaders for data fetching  
- State management using React hooks  
- Conditional rendering & UI state handling  
- Reusable UI components  
- Responsive, mobile-first layout  
- Persistent data handling using `localStorage`  
- Clean, readable, and maintainable code structure  

---

## ✨ Features

### 📖 Book Browsing
- Display a list of books from local JSON data  
- Card-based layout with book image, tags, rating, and category  
- Responsive grid system for all screen sizes  

### 🔍 Book Details Page
- Dynamic routing using book ID  
- Detailed book information:
  - Author  
  - Review  
  - Total pages  
  - Publisher  
  - Year of publishing  
  - Rating & tags  
- Scroll-to-top behavior on page load  

### ✅ Read List & Wishlist
- Mark books as **Read**  
- Add books to **Wishlist**  
- Prevent duplicate entries  
- Persistent storage using **localStorage**  
- Toast notifications for user feedback  

### 📊 Pages to Read (Chart View)
- Bar chart visualization of pages read per book  
- Custom-shaped bars using **Recharts**  
- Dynamic data based on Read List  
- Graceful empty-state handling  

### 🔃 Sorting & Tabs
- Sort Read List & Wishlist by:
  - Rating  
  - Number of pages  
  - Year of publishing  
- Tab-based navigation between Read List & Wishlist  

### 📱 Responsive UI
- Fully responsive design (mobile, tablet, desktop)  
- Hamburger menu for mobile navigation  
- Adaptive layouts and typography  

---

## 📱 Responsiveness Breakdown

### Mobile
- Hamburger navigation menu  
- Single-column layouts  
- Touch-friendly buttons  

### Tablet
- Two-column grid layouts  
- Balanced spacing and typography  

### Desktop
- Full navigation bar  
- Multi-column grids  
- Enhanced visual spacing  

---

boi-poka/<br/>
├── public/<br/>
│   └── booksData.json<br/>
├── src/<br/>
│   ├── assets/<br/>
│   │   ├── books.jpg<br/>
│   │   └── book.ico<br/>
│   ├── components/<br/>
│   │   ├── Banner/<br/>
│   │   ├── Header/<br/>
│   │   └── Footer/<br/>
│   ├── pages/<br/>
│   │   ├── Home/<br/>
│   │   ├── Books/<br/>
│   │   ├── Book/<br/>
│   │   ├── BookDetails/<br/>
│   │   ├── ReadList/<br/>
│   │   ├── PagesToRead/<br/>
│   │   ├── ErrorPage/<br/>
│   │   └── Root/<br/>
│   ├── Routes/<br/>
│   │   └── Routes.jsx<br/>
│   ├── utility/<br/>
│   │   └── addToDB.js<br/>
│   ├── index.css<br/>
│   └── main.jsx<br/>
├── eslint.config.js<br/>
├── index.html<br/>
├── package-lock.json<br/>
├── package.json<br/>
├── README.md<br/>
└── vite.config.js<br/>

---

## 🚀 Getting Started

### Run Locally
1. Open your terminal and run the following command to clone the repository to your local machine:
```bash
git clone https://github.com/MashrafiGit/boi_poka
```
2. Navigate into the project directory:
```bash
cd boi-poka
```
3. Install the dependencies:
```bash
npm install
```
4. Start the development server:
```bash
npm run dev
```
**or**

- Visit the live demo using the link above

---

## 🧠 Learning Objectives

This project was built to practice and understand:

- React component lifecycle & hooks  
- React Router (nested routes, loaders, params)  
- State and UI synchronization  
- Data persistence using `localStorage`  
- Conditional rendering & edge case handling  
- Sorting and filtering data in React  
- Chart integration using Recharts  
- Building scalable folder structures  
- Writing clean, maintainable React code  

---

## 📝 Notes & API / Data Limitations

- Frontend-only project  
- No backend or database  
- Book data is loaded from a static JSON file  
- Data persistence is handled using `localStorage`  
- No authentication system implemented  
- Intended strictly for learning and portfolio demonstration  

---

## 📈 Future Improvements

- Add authentication (login/signup)  
- Integrate real backend or REST API  
- Add search & category filtering  
- Improve accessibility (ARIA roles, keyboard support)  
- Convert utility logic into custom hooks  
- Add pagination for large book lists  
- Improve error handling & loading states  

---

💡 **Learning-by-Doing React Project**  
📌 **React Fundamentals & Routing Focused**  
🚀 **First Step Toward Scalable React Applications**