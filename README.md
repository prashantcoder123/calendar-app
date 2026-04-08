# 🚀 Interactive Calendar Component

A modern, responsive calendar component built with React that allows users to select date ranges, add notes per date, and experience a visually rich wall-calendar interface inspired by real-world designs.

---

## 🌐 Live Demo

👉 https://calendar-app-plum-one.vercel.app/

---

## ✨ Features

### 📅 Real Calendar (date-fns)

* Accurate month rendering
* Proper weekday alignment
* Dynamic date generation

### 🎯 Date Range Selection

* Select start and end dates
* Visual feedback:

  * 🟢 Start Date
  * 🔴 End Date
  * 🔵 Range Highlight

### 📝 Notes per Date

* Add notes for individual dates
* Notes linked to specific dates

### 💾 LocalStorage Persistence

* Notes are saved automatically
* Data persists after refresh

### 🔄 Month Navigation

* Navigate between months seamlessly

### 📱 Fully Responsive

* Works smoothly on mobile and desktop

### 🎨 Modern UI/UX

* Glassmorphism design
* Smooth animations
* Gradient highlights
* Diagonal image overlay (clip-path)

---

## 🛠 Tech Stack

* ⚛️ React (Vite)
* 🎨 Tailwind CSS
* 📆 date-fns

---

## 📂 Project Structure

```
src/
 ├── components/
 │    ├── Calendar.jsx
 │    ├── DayCell.jsx
 │    ├── Header.jsx
 │    ├── NotesPanel.jsx
 │
 ├── App.jsx
 ├── main.jsx
 ├── index.css
```

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```
git clone https://github.com/prashantcoder123/calendar-app.git
cd calendar-app
```

### 2️⃣ Install dependencies

```
npm install
```

### 3️⃣ Run the project

```
npm run dev
```

---

## 🎥 Demo Video

👉 (Add your Loom / YouTube link here)

---

## 🧠 Key Implementation Details

* Used **date-fns** for accurate date calculations
* Implemented **range selection logic** using React state
* Stored notes using **localStorage with date-based keys (yyyy-MM-dd)**
* Built reusable components for clean architecture
* Applied **CSS clip-path** for diagonal UI effect
* Focused on **UX and visual hierarchy** inspired by physical calendars

---

## 💡 Future Improvements

* 🌙 Dark/Light mode toggle
* 📌 Drag-to-select date range
* 🎉 Holiday & event markers
* ☁️ Backend integration for syncing notes

---

## 👨‍💻 Author

**Prashant Kumar**

* B.Tech CSE (3rd Year)
* MERN Stack Developer

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!
