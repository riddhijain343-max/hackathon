
/* ==================================
   SKILLTRACK - CLASS SCHEDULE
================================== */

// Sample weekly timetable
const weeklySchedule = [
    {
        day: "Monday",
        time: "09:00 AM",
        subject: "Mathematics",
        room: "Room 101"
    },
    {
        day: "Monday",
        time: "11:00 AM",
        subject: "Programming in C++",
        room: "Lab 1"
    },
    {
        day: "Tuesday",
        time: "10:00 AM",
        subject: "Digital Electronics",
        room: "Room 202"
    },
    {
        day: "Tuesday",
        time: "12:00 PM",
        subject: "Computer Networks",
        room: "Room 105"
    },
    {
        day: "Wednesday",
        time: "09:00 AM",
        subject: "Programming in C++",
        room: "Lab 1"
    },
    {
        day: "Wednesday",
        time: "11:00 AM",
        subject: "Database Management",
        room: "Room 103"
    },
    {
        day: "Thursday",
        time: "10:00 AM",
        subject: "Mathematics",
        room: "Room 101"
    },
    {
        day: "Thursday",
        time: "12:00 PM",
        subject: "Digital Electronics",
        room: "Room 202"
    },
    {
        day: "Friday",
        time: "09:00 AM",
        subject: "Computer Networks",
        room: "Room 105"
    },
    {
        day: "Friday",
        time: "11:00 AM",
        subject: "Database Management",
        room: "Room 103"
    }
];

// Render the weekly timetable
function renderSchedule() {
    const scheduleContainer = document.getElementById("weekly-schedule");

    if (!scheduleContainer) return;

    scheduleContainer.innerHTML = "";

    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
    ];

    days.forEach((day) => {
        const dayColumn = document.createElement("div");
        dayColumn.className = "schedule-day";

        const dayClasses = weeklySchedule.filter(
            (item) => item.day === day
        );

        let classesHTML = "";

        if (dayClasses.length === 0) {
            classesHTML = `<p class="empty-state">No classes</p>`;
        } else {
            classesHTML = dayClasses.map((item) => `
                <div class="schedule-class">
                    <span class="schedule-time">${item.time}</span>
                    <h4>${item.subject}</h4>
                    <p>${item.room}</p>
                </div>
            `).join("");
        }

        dayColumn.innerHTML = `
            <h3>${day}</h3>
            ${classesHTML}
        `;

        scheduleContainer.appendChild(dayColumn);
    });

    updateTodayClasses();
}

// Update today's classes on the dashboard
function updateTodayClasses() {
    const todayContainer = document.getElementById("today-classes");

    if (!todayContainer) return;

    const todayName = new Date().toLocaleDateString("en-US", {
        weekday: "long"
    });

    const todayClasses = weeklySchedule.filter(
        (item) => item.day === todayName
    );

    if (todayClasses.length === 0) {
        todayContainer.innerHTML = `
            <p class="empty-state">
                No classes scheduled for today.
            </p>
        `;
        return;
    }

    todayContainer.innerHTML = todayClasses.map((item) => `
        <div class="schedule-class">
            <span class="schedule-time">${item.time}</span>
            <h4>${item.subject}</h4>
            <p>${item.room}</p>
        </div>
    `).join("");
}

// Update the dashboard class count
function updateClassStats() {
    const classesStat = document.getElementById("classes-stat");

    if (classesStat) {
        const todayName = new Date().toLocaleDateString("en-US", {
            weekday: "long"
        });

        const todayClasses = weeklySchedule.filter(
            (item) => item.day === todayName
        );

        classesStat.textContent = todayClasses.length;
    }
}

// Load schedule
renderSchedule();
updateClassStats();
