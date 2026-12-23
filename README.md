# 🚀 Productivity Dashboard

A modern, interactive productivity dashboard designed to help you organize your daily activities, manage tasks, plan your schedule, and stay focused on your goals — all in one place.

The application provides a clean and user-friendly interface with useful productivity tools to make everyday work easier and more organized.

## ✨ Features

### 🏠 Dashboard
- Centralized overview of your productivity activities.
- Quick access to different productivity sections.
- Weather information at a glance.
- Dynamic background experience.

### ✅ To-Do List
- Add new tasks.
- Edit existing tasks.
- Mark tasks as completed.
- Delete tasks.
- Track pending and completed tasks.
- Manage your daily workload.

### 📅 Planner
- Organize your daily schedule.
- Add activities with specific times.
- View planned activities in chronological order.
- Keep your daily routine organized.

### ⏱️ Pomodoro Timer
- Focus timer for productive work sessions.
- Short break and long break sessions.
- Start, pause, resume and reset timer.
- Visual timer progress.
- Helps maintain focus through structured work intervals.

### 🎯 Goals
- Add and manage personal goals.
- Track goal completion.
- Monitor your progress.

### 🌤️ Weather
- View current weather information.
- Search weather conditions for different cities.
- Display temperature and weather descriptions.
- Weather information powered by WeatherAPI.

### 🎨 Theme Customization
- Light mode and dark mode.
- Save the selected theme using browser local storage.
- Maintain your preferred appearance after refreshing the page.

### 🖼️ Dynamic Background
- Time-based background experience.
- Different visual themes for different times of the day.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Application functionality and interactions |
| Local Storage | Saving user preferences and application data |
| WeatherAPI | Fetching weather information |
| Font Awesome | Icons |

## 📂 Project Structure

```text
Productivity-Dashboard/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── assets/
│   ├── images/
│   └── icons/
│
├── .gitignore
└── README.md
```

*Adjust the folder structure above to match your actual project.*

## 🚀 Getting Started

Follow these steps to run the application locally.

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Open the project

```bash
cd Productivity-Dashboard
```

### 3. Run the application

You can open `index.html` directly in your browser or use the **Live Server** extension in Visual Studio Code.

1. Open the project in VS Code.
2. Install Live Server if you haven't already.
3. Right-click on `index.html`.
4. Select **Open with Live Server**.

Your dashboard should now open in your browser.

## 🌦️ Weather API Setup

This project uses [WeatherAPI](https://www.weatherapi.com/) to retrieve weather information.

To configure weather functionality:

1. Visit WeatherAPI.
2. Create an account.
3. Generate your API key.
4. Configure the API key in your weather integration.

**Security note:** This is a frontend-only application. An API key used directly in browser-side JavaScript cannot be kept secret. Avoid committing your actual API key to a public repository. For production use, consider a backend or a weather service that does not require a private key.

## 💾 Data Storage

The application uses the browser's `localStorage` to retain selected application data and preferences.

This can include:
- Previously selected navigation tab.
- Light or dark theme preference.
- Other application data configured for local persistence.

Data stored in local storage remains available after refreshing the browser, but is specific to the browser and device being used.

## 🎯 Project Goals

The main objective of this project is to build an all-in-one productivity platform that:

- Makes daily task management easier.
- Encourages better time management.
- Helps users maintain focus.
- Provides a simple way to organize goals and schedules.
- Offers a clean and customizable user experience.

## 🔮 Future Improvements

Potential features for future development:

- User authentication and cloud synchronization.
- Weekly and monthly productivity analytics.
- Task reminders and notifications.
- Drag-and-drop task organization.
- Customizable dashboard themes.
- Improved mobile responsiveness.
- Calendar integration.

## 👨‍💻 Author

**Prashant Singh**

Built with HTML, CSS and JavaScript.

---

⭐ If you find this project useful, consider giving the repository a star!