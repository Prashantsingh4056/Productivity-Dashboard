// ==================== Theme Toggle ====================
const themeToggle = document.querySelector("#theme-toggle");

const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggle) {
        themeToggle.checked = theme === "dark";
    }
};

const savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener("change", () => {
        const nextTheme = themeToggle.checked ? "dark" : "light";
        localStorage.setItem("theme", nextTheme);
        applyTheme(nextTheme);
    });
}
// ==========================================================================

const dashbaord = document.querySelector(".main-content-cards")
const todoTab = document.querySelector(".todo-tab")
const plannerTab = document.querySelector(".planner-tab")
const pomodoroTab = document.querySelector(".pomodoro-tab")
const goalsTab = document.querySelector(".goals-tab")

const sectionTabs = document.querySelector(".section-tabs")
const displayTab = document.querySelector(".display-tab")

const allSections = document.querySelectorAll(".main-content-cards, .section-tab")
const allTabs = document.querySelectorAll(".nav-items");

let activeTarget = localStorage.getItem("activeTab") || "home";

sectionTabs.addEventListener("click", (e) => {

    const clickedTab = e.target.closest(".nav-items[data-target]")

    if (!clickedTab) return;

    const section = clickedTab.dataset.target;
    localStorage.setItem("activeTab", section)

    allSections.forEach((section) => {
        section.classList.add("hidden");
    })

    allTabs.forEach((tab) => {
        tab.classList.remove("active-tab");
    })

    let selectedTab;

    if (section === 'home') {
        selectedTab = dashbaord
        document.querySelector(".home").classList.add("active-tab")

    } else if (section === 'todo') {
        selectedTab = todoTab
        document.querySelector(".todo").classList.add("active-tab")

    } else if (section === 'planner') {
        selectedTab = plannerTab
        document.querySelector(".planner").classList.add("active-tab")

    } else if (section === 'pomodoro') {
        selectedTab = pomodoroTab
        document.querySelector(".pomodoro").classList.add("active-tab")

    } else if (section === 'goals') {
        selectedTab = goalsTab
        document.querySelector(".goals").classList.add("active-tab")

    }

    if (selectedTab) {
        selectedTab.classList.remove("hidden")
    }
});


const keepActiveTab = () => {

    const savedTab = localStorage.getItem("activeTab") || "home";

    allSections.forEach((section) => {
        section.classList.add("hidden");
    })

    allTabs.forEach((tab) => {
        tab.classList.remove("active-tab")
    })

    let selectedTab;

    if (savedTab === 'home') {
        selectedTab = dashbaord
        document.querySelector(".home").classList.add("active-tab")

    } else if (savedTab === 'todo') {
        selectedTab = todoTab
        document.querySelector(".todo").classList.add("active-tab")

    } else if (savedTab === 'planner') {
        selectedTab = plannerTab
        document.querySelector(".planner").classList.add("active-tab")

    } else if (savedTab === 'pomodoro') {
        selectedTab = pomodoroTab
        document.querySelector(".pomodoro").classList.add("active-tab")

    } else if (savedTab === 'goals') {
        selectedTab = goalsTab
        document.querySelector(".goals").classList.add("active-tab")

    }

    if (selectedTab) {
        selectedTab.classList.remove("hidden");

    }
}

keepActiveTab();

// =============== Weather API function Call ======================== 

const cityInput = document.querySelector(".city-input");

const fetchCurrentWeather = async (city) => {

    const temperature = document.querySelectorAll(".temperature, .weather-temp");
    const temperatureText = document.querySelectorAll(".temperature-text, .weather-condition");
    const tempreatureLocation = document.querySelectorAll(".temperature-location, .weather-location");
    const humidity = document.querySelector(".humidity");
    const wind = document.querySelector(".wind");
    const weatherImage = document.querySelectorAll(".weather-image");

    // Use API Key from https://www.weatherapi.com/
    const API_KEY = `https://api.weatherapi.com/v1/forecast.json?key=<.......>&q=${city}&days=3&aqi=no&alerts=yes`

    const response = await fetch(API_KEY);

    const data = await response.json();

    if (data) {
        temperature[0].innerHTML = `${data.current.temp_c}&deg;C`;
        temperature[1].innerHTML = `${data.current.temp_c}&deg;C`;
        temperatureText[0].innerText = data.current.condition.text;
        temperatureText[1].innerText = data.current.condition.text;
        tempreatureLocation[0].innerText = data.location.name;
        tempreatureLocation[1].innerText = data.location.name;
        humidity.innerText = `${data.current.humidity} %`;
        wind.innerText = `${data.current.wind_kph} km/h`;
        weatherImage[0].src = "https:" + data.current.condition.icon;
        weatherImage[1].src = "https:" + data.current.condition.icon;
    }

}

fetchCurrentWeather("kanpur");

cityInput.addEventListener("keydown", (e) => {

    if(e.key === 'Enter'){

        const city = cityInput.value.trim();

        if(!city) return;    

        fetchCurrentWeather(city);  
        
        cityInput.value = "";
    }
})

// ================================================================


// ====================== Dynamic Background Implementation =======================
// this function will change the background image based on the time of day from random 3-4 images of that time 

const backgrounds = {
    morning: [
        "morning_background_1",
        "morning_background_2",
        "morning_background_3",
    ],
    afternoon: [
        "afternoon_background_1",
        "afternoon_background_2",
        "afternoon_background_3",
    ],
    evening: [
        "evening_background_1",
        "evening_background_2",
        "evening_background_3",
        "evening_background_4"
    ],night: [
        "night_background_1",
        "night_background_2",
        "night_background_3",
    ],
}

const dynamicBackground = () => {

    const hour = new Date().getHours();
    let timeOfDay = "morning";

    if(hour >= 5 && hour < 12){
        timeOfDay = "morning"
    } else if (hour >= 12 && hour < 17){
        timeOfDay = "afternoon"
    } else if (hour >= 17 && hour < 19){
        timeOfDay = "evening"
    } else {
        timeOfDay = "night"
    }

    const randomBackgroundIndex = Math.floor(Math.random() * backgrounds[timeOfDay].length);
    const background = backgrounds[timeOfDay][randomBackgroundIndex];

    document.body.style.backgroundImage = `url(./assets/backgrounds/${background}.jpg)`

    console.log(background);
    
}

dynamicBackground();

// ================================================================================


// ====================== Live Clock Function ========================

const date = new Date();
const day = date.getDay();
const month = date.getMonth();

const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const monthName = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const setCurrentTimeAndDate = () => {
    const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    const week = date.getDay();
    const month = date.getMonth();
    const day = date.getDate();

    const dateString = `${dayName[week]}, ${monthName[month]} ${day}`
    const timeString = `${hours < 10 ? `0${hours}` : `${hours}`} : ${minutes < 10 ? `0${minutes}` : `${minutes}`} : ${seconds < 10 ? `0${seconds}` : `${seconds}`}`;

    const dateAndDay = document.querySelector(".date-string")
    const Time = document.querySelector(".time");
    Time.innerHTML = timeString;
    dateAndDay.innerHTML = dateString;
}

const timeInterval = setInterval(() => {
    setCurrentTimeAndDate();
}, 1000)

// ===================================================================




// ===================== Todo List Implementation =======================

const taskInput = document.querySelector(".task-text-input")
const todoList = document.querySelector(".task-list");
const addTaskBtn = document.querySelector(".add-task");

// ================= Dashboard Display ===================
const todoTasksDashboard = document.querySelector(".todo-tasks")
const pendingTasks = document.querySelector(".pending")
const completedTasks = document.querySelector(".completed")


// let tasks = [
// {
//     id: Date.now(),
//     title: "Complete DSA Practice",
//     status: "pending",
// },
// {
//     id: Date.now(),
//     title: "Complete DSA Practice",
//     status: "pending",
// },
// {
//     id: Date.now(),
//     title: "Complete DSA Practice",
//     status: "done",
// },
// ];

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const showTasks = () => {

    todoList.innerHTML = "";
    todoTasksDashboard.innerHTML = "";


    const getNumberOfCompletedTasks = () => {

        let completedTasks = 0;

        tasks.forEach((task) => {

            if (task.status === "done") completedTasks++;
        })

        return completedTasks;
    }

    tasks.forEach((elem) => {

        const task = `
        <div class="task">
                            <div class="left-part" onclick="updateTaskStatus(${elem.id})">
                                <input type="checkbox" ${elem.status === "pending" ? "" : "checked"} name="" id="">
                                <p class="task-title ${elem.status === "pending" ? "" : "line-through"}">${elem.title}</p>
                                </div>
                                <div class="right-part">

                                ${elem.isEditingMode ? "<input class='new-title-input' type='text' placeholder='Enter a new Title'>" : ""}

                                
                                <div class="${elem.isEditingMode ? "hidden" : ""}" onclick="editTask(${elem.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil-line preview-icon"><path d="M13 21h8"/><path d="m15 5 4 4"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg></div>
                                
                             
                                <div class="${elem.isEditingMode ? "" : "hidden"}" onclick="saveTask(${elem.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check preview-icon"><path d="M20 6 9 17l-5-5"/></svg></div>
                                <div onclick="deleteTask(${elem.id})"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></div>
                                <div class="task-status ${elem.status === "pending" ? "task-pending" : "task-done"}" >
                                    ${elem.status}
                                </div>
                                
                            </div>
                        </div>
        `;

        const taskAtDashboard = `
        <div class="task">
                                <div class="task-data">
                                    ${elem.status === "pending" ? "<i class='fa-regular fa-circle status-icon-pending'></i>" : "<i class='fa-solid fa-check status-icon-done'></i>"}
                                    <h3 class="task-title">${elem.title}</h3>
                                </div>
                                <div class="task-status ${elem.status === "pending" ? "task-pending" : "task-done"}">
                                    ${elem.status}
                                </div>
                            </div>
        `

        todoList.innerHTML += task;
        todoTasksDashboard.innerHTML += taskAtDashboard;

        const completedTasksCount = getNumberOfCompletedTasks();
        pendingTasks.innerText = `${tasks.length - completedTasksCount} Pending ●`
        completedTasks.innerText = `${completedTasksCount} Completed`;
    })
}
showTasks();


const updateTaskStatus = (id) => {

    tasks.forEach((task) => {

        if (task.id === id) {
            task.status = task.status === "pending" ? "done" : "pending"
        }
    })

    localStorage.setItem("tasks", JSON.stringify(tasks))
    showTasks();
}

const editTask = (id) => {

    tasks.forEach((task) => {

        if (task.id === id) {
            task.isEditingMode = task.isEditingMode ? false : true;
        }
    })

    localStorage.setItem("tasks", JSON.stringify(tasks))
    showTasks();
}

const saveTask = (id) => {

    const newTitle = document.querySelector(".new-title-input")

    const newTitleText = newTitle.value;

    tasks.forEach((task) => {

        if (task.id === id) {

            if (newTitleText.trim()) task.title = newTitleText;
            task.isEditingMode = false;
        }
    })

    localStorage.setItem("tasks", JSON.stringify(tasks))
    showTasks();
}

const deleteTask = (id) => {

    tasks = tasks.filter((task) => task.id !== id);

    localStorage.setItem("tasks", JSON.stringify(tasks))
    showTasks();
    updateNumberOfTasks();
}

const updateNumberOfTasks = () => {

    const noOfTasks = document.querySelector(".tab-right-heading");

    noOfTasks.innerText = `${tasks.length} Tasks`
}

updateNumberOfTasks();


const addTask = () => {

    const taskText = taskInput.value;

    if (!taskText.trim()) return;

    const taskObj = {
        id: Date.now(),
        title: taskText,
        status: "pending",
        isEditingMode: false
    }

    tasks.push(taskObj);

    localStorage.setItem("tasks", JSON.stringify(tasks))
    showTasks();
    updateNumberOfTasks();

    taskInput.value = "";
}

addTaskBtn.addEventListener("click", () => {
    addTask();
})

// ======================================================================




// ==================== Daily Planner Implementation ====================

const plannerTasks = document.querySelector(".planner-tasks");
const addActivityBtn = document.querySelector(".add-activity-btn");
const activityInput = document.querySelector(".planner-activity input");
const planTimeInput = document.querySelector(".time-input select");
const activities = document.querySelector(".activities div");


// ===================== Dashboard Display=======================

const plannerTasksDashboard = document.querySelector(".planner-task-list");

// let dailySchedule = [
// {
//     id: Date.now(),
//     time: "06:00 AM",
//     activity: "Wave up & Freshen Up"
// },
// {
//     id: Date.now(),
//     time: "07:00 AM",
//     activity: "Exercise"
// },
// {
//     id: Date.now(),
//     time: "10:00 PM",
//     activity: "DSA Practice"
// },
// {
//     id: Date.now(),
//     time: "09:00 PM",
//     activity: "DSA Practice"
// },
// ]

let dailySchedule = JSON.parse(localStorage.getItem("dailySchedule")) || [];

const showDailyPlans = () => {

    plannerTasks.innerHTML = "";
    plannerTasksDashboard.innerHTML = "";

    dailySchedule.forEach((elem) => {

        const plan = `
        <div class="planner-task">
                            <div class="task-time">
                                ${elem.time}
                            </div>
                            <div class="route">

                            </div>
                            <div class="task-title">
                                <div>
                                    <h1>${elem.activity}</h1>
                                    <i onclick="deletePlan(${elem.id})" class="fa-regular fa-trash-can"></i>
                                </div>
                            </div>
                        </div>
        `

        const planDashboard = `
        <div class="planner-task">
                                <div class="planner-time">${elem.time}</div>
                                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24"
                                    fill="none" stroke="#c705f2" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-line-dot-top-vertical preview-icon">
                                    <path d="M12 9v12" />
                                    <circle cx="12" cy="6" r="3" />
                                </svg>
                                <div class="planner-task-activity">
                                    ${elem.activity}
                                </div>
                            </div>
        `

        plannerTasks.innerHTML += plan;
        plannerTasksDashboard.innerHTML += planDashboard;
    })
}



const updateNumberOfPlans = () => {

    activities.innerText = `${dailySchedule.length} Activities`;
}

const addDailyPlan = () => {

    const plannerTaskText = activityInput.value;
    const timeInputText = planTimeInput.value;

    if (!plannerTaskText.trim()) return;

    const planObj = {
        id: Date.now(),
        time: timeInputText,
        activity: plannerTaskText
    }

    dailySchedule.push(planObj);
    sortPlans();

    localStorage.setItem("dailySchedule", JSON.stringify(dailySchedule));
    showDailyPlans();
    updateNumberOfPlans();

    activityInput.value = "";
}

const deletePlan = (id) => {

    dailySchedule = dailySchedule.filter((plan) => plan.id !== id);

    localStorage.setItem("dailySchedule", JSON.stringify(dailySchedule));
    sortPlans();
    showDailyPlans();
    updateNumberOfPlans();
}



function convertTimeToMinutes(time) {
    let [clock, modifier] = time.split(" ");

    let [hours, minutes] = clock.split(":").map(Number);

    if (modifier === "PM" && hours !== 12) {
        hours += 12;
    }

    if (modifier === "AM" && hours === 12) {
        hours = 0;
    }

    return hours * 60 + minutes;
}

function sortPlans() {

    dailySchedule.sort((a, b) => {
        return convertTimeToMinutes(a.time) -
            convertTimeToMinutes(b.time);
    });

}

addActivityBtn.addEventListener("click", () => {

    addDailyPlan();
})

sortPlans();
showDailyPlans();
updateNumberOfPlans();
// ======================================================================




// ===================== Pomodoro Timer Implementation ==================



let timeLeft = 25 * 60;
const timerValue = document.querySelectorAll(".timer-value");
const timerOptions = document.querySelectorAll(".timer-option");
const startBtn = document.querySelectorAll(".start-btn, .start-timer");
const resetBtn = document.querySelectorAll(".reset-btn, .reset-timer");
const timerText = document.querySelectorAll(".timer-text");
const outerCircle = document.querySelectorAll(".outer-circle");
let selectedTimerMode = 25 * 60;
let isTimerRunning = false;

let timerInterval;


const startTimer = () => {

    if (isTimerRunning) {
        clearInterval(timerInterval)
        isTimerRunning = false;

        startBtn[0].innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-play preview-icon">
                                    <path
                                        d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                                </svg> Start
        `
        startBtn[1].innerHTML = `
            <i class="fa-solid fa-play"></i> Start
        `

    } else {
        isTimerRunning = true;
        startBtn[0].innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pause preview-icon"><rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/></svg> Pause
        `;
        startBtn[1].innerHTML = `
        <i class="fa-solid fa-pause"></i> Pause
        `;

        timerInterval = setInterval(() => {

            const minutes = parseInt(timeLeft / 60);
            const seconds = parseInt(timeLeft % 60);

            const timeString = `${minutes < 10 ? `0${minutes}` : `${minutes}`} : ${seconds < 10 ? `0${seconds}` : `${seconds}`}`

            timerValue[0].innerText = timeString;
            timerValue[1].innerText = timeString;
            updateTimerRing();
            timeLeft--;


            if (timeLeft < 0) {
                clearInterval(timerInterval);

                startBtn[0].innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rotate-ccw preview-icon"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg> Restart
                `
                startBtn[1].innerHTML = `
                <i class="fa-solid fa-rotate-right"></i> Restart
                `
                isTimerRunning = false;
                timeLeft = selectedTimerMode;
            }

        }, 1000)
    }

}

document.querySelector(".timer-options").addEventListener("click", (e) => {


    const clickedOption = e.target.closest(".timer-option[data-time]");
    if (!clickedOption) return;

    clearInterval(timerInterval);
    startBtn[0].innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-play preview-icon">
                                    <path
                                        d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                                </svg> Start
    `
    startBtn[1].innerHTML = `
    <i class="fa-solid fa-play"></i> Start
    `
    timeLeft = selectedTimerMode;
    updateTimerRing();

    timerOptions.forEach((option) => {
        option.classList.remove("active-tab");
    })

    if (clickedOption.dataset.time === "25 min") {
        timeLeft = 25 * 60;
        selectedTimerMode = 25 * 60;
        clickedOption.classList.add("active-tab")
        timerText[0].innerText = "Focus Session";
        timerText[1].innerText = "Focus Session";
    } else if (clickedOption.dataset.time === "5 min") {
        timeLeft = 5 * 60;
        selectedTimerMode = 5 * 60;
        clickedOption.classList.add("active-tab")
        timerText[0].innerText = "Short Break";
        timerText[1].innerText = "Short Break";
    } else if (clickedOption.dataset.time === "15 min") {
        timeLeft = 15 * 60;
        selectedTimerMode = 15 * 60;
        clickedOption.classList.add("active-tab")
        timerText[0].innerText = "Long Break";
        timerText[1].innerText = "Long Break";
    }

    timerValue[0].innerText = `${timeLeft / 60 < 10 ? `0${timeLeft / 60}` : `${timeLeft / 60}`} : ${timeLeft % 60 < 10 ? `0${timeLeft % 60}` : `${timeLeft % 60}`}`;
    timerValue[1].innerText = `${timeLeft / 60 < 10 ? `0${timeLeft / 60}` : `${timeLeft / 60}`} : ${timeLeft % 60 < 10 ? `0${timeLeft % 60}` : `${timeLeft % 60}`}`;

})

const resetTimer = () => {

    clearInterval(timerInterval);
    startBtn[0].innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-play preview-icon">
                                    <path
                                        d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                                </svg> Start
        `
    startBtn[1].innerHTML = `
            <i class="fa-solid fa-play"></i> Start
        `

    const timeString = `${selectedTimerMode / 60 < 10 ? `0${selectedTimerMode / 60}` : `${selectedTimerMode / 60}`} : ${selectedTimerMode % 60 < 10 ? `0${selectedTimerMode % 60}` : `${selectedTimerMode % 60}`}`;

    timerValue[0].innerText = timeString;
    timerValue[1].innerText = timeString;
    timeLeft = selectedTimerMode;

    updateTimerRing();
}

const updateTimerRing = () => {

    const bluePercent = (timeLeft / selectedTimerMode) * 100;

    outerCircle[0].style.background = `conic-gradient(rgb(116, 17, 245) 0% ${bluePercent}%,
                        transparent ${bluePercent}% 100%)`
    outerCircle[1].style.background = `conic-gradient(rgb(116, 17, 245) 0% ${bluePercent}%,
                        transparent ${bluePercent}% 100%)`



}

startBtn[0].addEventListener("click", () => {

    startTimer();
})
startBtn[1].addEventListener("click", () => {

    startTimer();
})

resetBtn[0].addEventListener("click", () => {

    resetTimer();
})
resetBtn[1].addEventListener("click", () => {

    resetTimer();
})

// ======================================================================





// ==================== Daily Goals Implementation ====================

const dailyGoalsList = document.querySelector(".goals-tab .daily-goals-list");
const addGoalBtn = document.querySelector(".goal-status button");
const goalInput = document.querySelector(".tab-middle-input div input");
const progressBar = document.querySelector(".goal-status .progress-bar");
const progressText = document.querySelector(".progress-bar-text");


// ======================= Dashboard Display ======================
const dailyGoalsListDashboard = document.querySelector(".goals-data .daily-goals-list");

// let dailyGoals = [
// {
//     id: Date.now(),
//     text: "Study for two hours",
//     completed: true,
// },
// {
//     id: Date.now(),
//     text: "Solve 5 DSA Problems",
//     completed: true,
// },
// {
//     id: Date.now(),
//     text: "Exercise for 30 minutes",
//     completed: false,
// },
// ]

let dailyGoals = JSON.parse(localStorage.getItem("dailyGoals")) || [];

const showGoals = () => {

    dailyGoalsList.innerHTML = "";
    dailyGoalsListDashboard.innerHTML = "";

    dailyGoals.forEach((elem) => {

        const goal = `
        <div class="daily-goal">
                            <div onclick="updateGoalStatus(${elem.id})">
                                <input type="checkbox" ${elem.completed ? "checked" : ""} name="" id="">
                                <h2 class="goal-title">
                                    ${elem.text}
                                </h2>
                            </div>
                            <i onclick="deleteGoal(${elem.id})" class="fa-regular fa-trash-can"></i>

                        </div>
        `

        const goalDashboard = `
        <div class="daily-goal">
                                    ${elem.completed ? '<i class="fa-solid fa-check status-icon-done"></i>' : '<i class="fa-regular fa-circle status-icon-pending"></i>'}
                                    <div class="goal-title">
                                        ${elem.text}
                                    </div>
                                </div>
        `

        dailyGoalsList.innerHTML += goal;
        dailyGoalsListDashboard.innerHTML += goalDashboard;
        updateNumberOfGoalsCompletedAtDashboard();
    })
}


const updateNumberOfGoalsCompletedAtDashboard = () => {

    const progressBarDashboard = document.querySelector(".progress-bar .progress-text");
    const progressBarDiv = document.querySelector(".progress-bar div:nth-child(2) div");


    let completedGoals = 0;

    dailyGoals.forEach((goal) => {

        if (goal.completed === true) completedGoals++;
    })

    const barWidth = (completedGoals / dailyGoals.length) * 100;

    const progressBarText = `${completedGoals} of ${dailyGoals.length} completed`;

    progressBarDashboard.innerText = progressBarText;
    progressBarDiv.style.width = `${barWidth}%`
}

const updateGoalProgress = () => {

    let completedGoals = 0;

    dailyGoals.forEach((goal) => {

        if (goal.completed === true) completedGoals++;
    })

    const progressBarWidth = (completedGoals / dailyGoals.length) * 100;


    progressBar.style.width = `${progressBarWidth}%`;
    progressText.innerText = `${completedGoals} of ${dailyGoals.length} completed`
}

const addGoals = () => {

    const goalInputText = goalInput.value;

    if (!goalInputText.trim()) return;

    const goalObj = {
        id: Date.now(),
        text: goalInputText,
        completed: false
    }

    dailyGoals.push(goalObj);

    localStorage.setItem("dailyGoals", JSON.stringify(dailyGoals));
    updateGoalProgress();
    showGoals();

    goalInput.value = "";
}

addGoalBtn.addEventListener("click", () => {

    addGoals();
})

const deleteGoal = (id) => {

    dailyGoals = dailyGoals.filter((goal) => goal.id !== id);

    localStorage.setItem("dailyGoals", JSON.stringify(dailyGoals));
    showGoals()
    updateGoalProgress();
}

const updateGoalStatus = (id) => {

    dailyGoals.forEach((goal) => {

        if (goal.id === id) {

            goal.completed = goal.completed ? false : true;
        }
    })

    localStorage.setItem("dailyGoals", JSON.stringify(dailyGoals));
    updateGoalProgress()
    showGoals()
}

showGoals();
updateGoalProgress();
updateNumberOfGoalsCompletedAtDashboard();


// ======================================================================




// ========================= Get Random Quote ===========================

const getRandomQuote = async () => {

    // FreeAPI API Key
    const response = await fetch("https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/quotes/quote/random")

    const data = await response.json();

    const quote = document.querySelector(".quote")
    const quoteAuther = document.querySelector(".quote-author")

    quote.innerText = `"${data.data.content}"`;
    quoteAuther.innerText = `- ${data.data.author}`;
}

getRandomQuote();

// ======================================================================
