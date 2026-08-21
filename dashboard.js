// ==========================================
// LEARNORA - COMPLETE DASHBOARD JAVASCRIPT
// ==========================================


// ==========================================
// 1. GET ELEMENTS
// ==========================================

const subjectModal = document.getElementById("subjectModal");
const addSubjectBtn = document.getElementById("addSubjectBtn");
const closeModal = document.getElementById("closeModal");
const subjectForm = document.getElementById("subjectForm");

const subjectName = document.getElementById("subjectName");
const subjectMark = document.getElementById("subjectMark");
const maxMark = document.getElementById("maxMark");
const difficulty = document.getElementById("difficulty");
const examDate = document.getElementById("examDate");

const percentage = document.getElementById("percentage");
const priority = document.getElementById("priority");

const totalSubjects = document.getElementById("totalSubjects");
const averageScore = document.getElementById("averageScore");

const addMarkBtn = document.getElementById("addMarkBtn");


// ==========================================
// 2. SUBJECT DATA
// ==========================================

let subjects = JSON.parse(localStorage.getItem("learnoraSubjects")) || [
    {
        name: "Mathematics",
        mark: 45,
        maxMark: 100,
        difficulty: "hard",
        examDate: "2026-08-20"
    },

    {
        name: "Physics",
        mark: 62,
        maxMark: 100,
        difficulty: "medium",
        examDate: "2026-08-25"
    },

    {
        name: "Java",
        mark: 80,
        maxMark: 100,
        difficulty: "easy",
        examDate: "2026-08-30"
    }
];


// ==========================================
// 3. SAVE DATA
// ==========================================

function saveSubjects() {

    localStorage.setItem(
        "learnoraSubjects",
        JSON.stringify(subjects)
    );

}


// ==========================================
// 4. OPEN SUBJECT MODAL
// ==========================================

if (addSubjectBtn) {

    addSubjectBtn.addEventListener("click", function () {

        subjectModal.classList.add("show");

        subjectName.focus();

    });

}


// ==========================================
// 5. CLOSE SUBJECT MODAL
// ==========================================

if (closeModal) {

    closeModal.addEventListener("click", function () {

        subjectModal.classList.remove("show");

    });

}


// ==========================================
// 6. CLOSE MODAL WHEN CLICKING OUTSIDE
// ==========================================

if (subjectModal) {

    subjectModal.addEventListener("click", function (event) {

        if (event.target === subjectModal) {

            subjectModal.classList.remove("show");

        }

    });

}


// ==========================================
// 7. ESC KEY CLOSE MODAL
// ==========================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        subjectModal.classList.remove("show");

    }

});


// ==========================================
// 8. CALCULATE PERCENTAGE
// ==========================================

function calculatePercentage() {

    const mark = Number(subjectMark.value);
    const maximum = Number(maxMark.value);

    if (
        subjectMark.value === "" ||
        maxMark.value === "" ||
        maximum <= 0
    ) {

        percentage.textContent = "0%";

        return 0;

    }

    let result = (mark / maximum) * 100;

    if (result < 0) {
        result = 0;
    }

    if (result > 100) {
        result = 100;
    }

    result = Math.round(result);

    percentage.textContent = result + "%";

    return result;

}


// ==========================================
// 9. CALCULATE PRIORITY
// ==========================================

function calculatePriority() {

    const score = calculatePercentage();

    const level = difficulty.value;

    let result = "Low";

    // Very low marks
    if (score < 50) {

        result = "High";

    }

    // Medium marks
    else if (score < 70) {

        result = "Medium";

    }

    // Good marks
    else {

        result = "Low";

    }


    // Difficulty can increase priority

    if (level === "hard") {

        if (result === "Low") {
            result = "Medium";
        }

        else if (result === "Medium") {
            result = "High";
        }

    }


    priority.textContent = result;

    return result;

}


// ==========================================
// 10. UPDATE CALCULATION WHEN MARK CHANGES
// ==========================================

if (subjectMark) {

    subjectMark.addEventListener(
        "input",
        calculatePriority
    );

}


if (maxMark) {

    maxMark.addEventListener(
        "input",
        calculatePriority
    );

}


if (difficulty) {

    difficulty.addEventListener(
        "change",
        calculatePriority
    );

}


// ==========================================
// 11. ADD SUBJECT
// ==========================================

if (subjectForm) {

    subjectForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const name = subjectName.value.trim();

        const mark = Number(subjectMark.value);

        const maximum = Number(maxMark.value);

        const level = difficulty.value;

        const date = examDate.value;


        // Validation

        if (name === "") {

            alert("Please enter the subject name.");

            return;

        }


        if (mark < 0 || maximum <= 0) {

            alert("Please enter valid marks.");

            return;

        }


        if (mark > maximum) {

            alert("Mark cannot be greater than maximum mark.");

            return;

        }


        if (level === "") {

            alert("Please select difficulty.");

            return;

        }


        if (date === "") {

            alert("Please select exam date.");

            return;

        }


        // Create subject object

        const newSubject = {

            name: name,

            mark: mark,

            maxMark: maximum,

            difficulty: level,

            examDate: date

        };


        // Add to array

        subjects.push(newSubject);


        // Save

        saveSubjects();


        // Update dashboard

        updateDashboard();


        // Close modal

        subjectModal.classList.remove("show");


        // Reset form

        subjectForm.reset();


        // Reset calculation

        percentage.textContent = "0%";

        priority.textContent = "-";


        alert(
            name + " has been added successfully!"
        );

    });

}


// ==========================================
// 12. UPDATE DASHBOARD STATISTICS
// ==========================================

function updateDashboard() {

    // Total subjects

    totalSubjects.textContent = subjects.length;


    // Average score

    if (subjects.length === 0) {

        averageScore.textContent = "0%";

    }

    else {

        let totalPercentage = 0;


        subjects.forEach(function (subject) {

            totalPercentage +=
                (subject.mark / subject.maxMark) * 100;

        });


        const average =
            Math.round(
                totalPercentage / subjects.length
            );


        averageScore.textContent =
            average + "%";

    }


    // Update focus subjects

    updateFocusSubjects();

}


// ==========================================
// 13. UPDATE SUBJECT FOCUS AREA
// ==========================================

function updateFocusSubjects() {

    const subjectContainer =
        document.querySelectorAll(".right-column .card")[0];


    if (!subjectContainer) {
        return;
    }


    const subjectsToImprove =
        [...subjects]
            .sort(function (a, b) {

                const scoreA =
                    (a.mark / a.maxMark) * 100;

                const scoreB =
                    (b.mark / b.maxMark) * 100;

                return scoreA - scoreB;

            })
            .slice(0, 3);


    let html = `

        <div class="card-header">

            <div>

                <p class="section-label">
                    FOCUS AREAS
                </p>

                <h2>
                    Subjects to Improve
                </h2>

            </div>

        </div>

    `;


    if (subjectsToImprove.length === 0) {

        html += `
            <p style="color:#999;font-size:12px;">
                No subjects added yet.
            </p>
        `;

    }


    subjectsToImprove.forEach(function (subject) {

        const score =
            Math.round(
                (subject.mark / subject.maxMark) * 100
            );


        let dotClass = "green";

        let priorityText = "Good";


        if (score < 50) {

            dotClass = "red";

            priorityText = "High";

        }

        else if (score < 70) {

            dotClass = "orange";

            priorityText = "Medium";

        }


        html += `

            <div class="subject">

                <div class="subject-name">

                    <span class="dot ${dotClass}">
                    </span>

                    <div>

                        <strong>
                            ${subject.name}
                        </strong>

                        <small>
                            ${score}% score
                        </small>

                    </div>

                </div>

                <span class="priority">
                    ${priorityText}
                </span>

            </div>

        `;

    });


    subjectContainer.innerHTML = html;

}


// ==========================================
// 14. ADD EXAM MARK BUTTON
// ==========================================

if (addMarkBtn) {

    addMarkBtn.addEventListener("click", function () {

        subjectModal.classList.add("show");

        subjectName.focus();

    });

}


// ==========================================
// 15. TODAY'S PLAN BUTTON
// ==========================================

const todayPlanBtn =
    document.querySelector(
        ".welcome-card .primary-btn"
    );


if (todayPlanBtn) {

    todayPlanBtn.addEventListener(
        "click",
        function () {

            const schedule =
                document.querySelector(
                    ".content-grid .card"
                );

            if (schedule) {

                schedule.scrollIntoView({

                    behavior: "smooth"

                });

            }

        }
    );

}


// ==========================================
// 16. VIEW ALL BUTTON
// ==========================================

const viewAllBtn =
    document.querySelector(".view-btn");


if (viewAllBtn) {

    viewAllBtn.addEventListener(
        "click",
        function () {

            alert(
                "Your complete study schedule will be available here."
            );

        }
    );

}


// ==========================================
// 17. SUBJECT PRIORITY CALCULATION
// ==========================================

function getPriority(subject) {

    const score =
        (subject.mark / subject.maxMark) * 100;


    if (
        score < 50 ||
        subject.difficulty === "hard"
    ) {

        return "High";

    }


    if (
        score < 70 ||
        subject.difficulty === "medium"
    ) {

        return "Medium";

    }


    return "Low";

}


// ==========================================
// 18. DISPLAY SUBJECT INFORMATION
// ==========================================

function displaySubjectInfo() {

    console.log("Learnora Subjects:");

    subjects.forEach(function (subject) {

        const score =
            Math.round(
                (subject.mark / subject.maxMark) * 100
            );

        console.log(
            subject.name +
            " - " +
            score +
            "% - " +
            getPriority(subject)
        );

    });

}


// ==========================================
// 19. PREVENT NEGATIVE MARKS
// ==========================================

if (subjectMark) {

    subjectMark.addEventListener(
        "input",
        function () {

            if (Number(this.value) < 0) {

                this.value = 0;

            }

        }
    );

}


if (maxMark) {

    maxMark.addEventListener(
        "input",
        function () {

            if (Number(this.value) < 1) {

                this.value = 1;

            }

        }
    );

}


// ==========================================
// 20. INITIAL DASHBOARD LOAD
// ==========================================

updateDashboard();

displaySubjectInfo();


// ==========================================
// 21. CONSOLE MESSAGE
// ==========================================

console.log(
    "Learnora Dashboard loaded successfully!"
);