
/* ==================================
   SKILLTRACK - ATTENDANCE
================================== */

// Sample attendance data
const attendanceData = [
    {
        subject: "Mathematics",
        attended: 18,
        total: 20
    },
    {
        subject: "Programming in C++",
        attended: 16,
        total: 18
    },
    {
        subject: "Digital Electronics",
        attended: 14,
        total: 16
    },
    {
        subject: "Computer Networks",
        attended: 12,
        total: 15
    },
    {
        subject: "Database Management",
        attended: 17,
        total: 20
    }
];

// Calculate attendance percentage
function calculateAttendance(attended, total) {
    if (total === 0) {
        return 0;
    }

    return Math.round((attended / total) * 100);
}

// Display attendance table
function renderAttendance() {
    const attendanceTable = document.getElementById("attendance-table");

    if (!attendanceTable) {
        return;
    }

    attendanceTable.innerHTML = "";

    attendanceData.forEach((item) => {
        const percentage = calculateAttendance(
            item.attended,
            item.total
        );

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.subject}</td>
            <td>${item.attended}</td>
            <td>${item.total}</td>
            <td>
                <span class="${percentage < 75 ? "low-attendance" : "good-attendance"}">
                    ${percentage}%
                </span>
            </td>
        `;

        attendanceTable.appendChild(row);
    });

    updateAttendanceStats();
}

// Calculate overall attendance
function updateAttendanceStats() {
    let totalAttended = 0;
    let totalClasses = 0;

    attendanceData.forEach((item) => {
        totalAttended += item.attended;
        totalClasses += item.total;
    });

    const overallPercentage = calculateAttendance(
        totalAttended,
        totalClasses
    );

    // Update dashboard attendance card
    const attendanceStat = document.getElementById("attendance-stat");

    if (attendanceStat) {
        attendanceStat.textContent = `${overallPercentage}%`;
    }

    // Update dashboard attendance overview
    const attendanceOverview = document.getElementById(
        "attendance-overview"
    );

    if (attendanceOverview) {
        attendanceOverview.innerHTML = `
            <div class="attendance-summary">
                <h3>${overallPercentage}%</h3>
                <p>Overall attendance</p>

                <div class="progress-bar">
                    <div
                        class="progress-fill"
                        style="width: ${overallPercentage}%"
                    ></div>
                </div>

                <p>
                    Attended ${totalAttended} out of ${totalClasses} classes
                </p>
            </div>
        `;
    }
}

// Load attendance when the page opens
renderAttendance();
