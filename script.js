function openFeatures() {

    const allElems = document.querySelectorAll('.elem');
    const fullElemPage = document.querySelectorAll('.fullElem');
    const fullElemPageBackBtn = document.querySelectorAll('.fullElem .back');

    allElems.forEach(function (elem) {

        elem.addEventListener('click', function () {

            fullElemPage[elem.id].style.display = 'block';

        });

    });

    fullElemPageBackBtn.forEach(function (back) {

        back.addEventListener('click', function () {

            fullElemPage[back.id].style.display = 'none';

        });

    });

}

openFeatures();





// ============================================
// TODO LIST
// ============================================

function todoList() {

    let currentTask = [];

    if (localStorage.getItem('currentTask')) {

        currentTask =
            JSON.parse(localStorage.getItem('currentTask'));

    }

    function renderTask() {

        const allTask =
            document.querySelector('.allTask');

        let sum = '';

        currentTask.forEach(function (elem, idx) {

            sum += `
            <div class="task">

                <h5>
                    ${elem.task}

                    <span class="${elem.imp ? 'important' : 'normal'}">
                        ${elem.imp ? 'Important' : ''}
                    </span>
                </h5>

                <p>${elem.details}</p>

                <button id="${idx}">
                    Mark as Completed
                </button>

            </div>
            `;

        });

        allTask.innerHTML = sum;

        localStorage.setItem(
            'currentTask',
            JSON.stringify(currentTask)
        );

        document.querySelectorAll('.task button')
            .forEach(function (btn) {

                btn.addEventListener('click', function () {

                    currentTask.splice(btn.id, 1);

                    renderTask();

                });

            });

    }

    renderTask();

    const form =
        document.querySelector('.addTask form');

    const taskInput =
        document.querySelector('#task-input');

    const taskDetailsInput =
        document.querySelector('.addTask textarea');

    const taskCheckbox =
        document.querySelector('#check');



    form.addEventListener('submit', function (e) {

        e.preventDefault();

        if (taskInput.value.trim() === '') return;

        currentTask.push({

            task: taskInput.value,
            details: taskDetailsInput.value,
            imp: taskCheckbox.checked

        });

        renderTask();

        taskInput.value = '';
        taskDetailsInput.value = '';
        taskCheckbox.checked = false;

    });

}

todoList();






// ============================================
// DAILY PLANNER
// ============================================

function dailyPlanner() {

    const dayPlanner =
        document.querySelector('.day-planner');

    let dayPlanData =
        JSON.parse(localStorage.getItem('dayPlanData')) || {};

    const hours = Array.from(
        { length: 18 },
        (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`
    );

    let wholeDaySum = '';

    hours.forEach(function (elem, idx) {

        wholeDaySum += `
        <div class="day-planner-time">

            <p>${elem}</p>

            <input
                id="${idx}"
                type="text"
                placeholder="..."

            >

        </div>
        `;

    });

    dayPlanner.innerHTML = wholeDaySum;

    const dayPlannerInput =
        document.querySelectorAll('.day-planner input');

    dayPlannerInput.forEach(function (elem) {

        elem.value = dayPlanData[elem.id] || '';

        elem.addEventListener('input', function () {

            dayPlanData[elem.id] = elem.value;

            localStorage.setItem(
                'dayPlanData',
                JSON.stringify(dayPlanData)
            );

        });

    });

}

dailyPlanner();







// ============================================
// MOTIVATIONAL QUOTE
// ============================================

function motivationalQuote() {

    const motivationQuoteContent =
        document.querySelector('.motivation-2 h1');

    const motivationAuthor =
        document.querySelector('.motivation-3 h2');

    async function fetchQuote() {

        try {

            const response = await fetch(
                'https://dummyjson.com/quotes/random'
            );

            const data = await response.json();

            motivationQuoteContent.innerHTML =
                data.quote;

            motivationAuthor.innerHTML =
                `- ${data.author}`;

        }

        catch (error) {

            console.log(error);

            motivationQuoteContent.innerHTML =
                'Failed to load quote';

            motivationAuthor.innerHTML = '';

        }

    }

    fetchQuote();

}

motivationalQuote();







// ============================================
// POMODORO TIMER
// ============================================

function pomodoroTimer() {

    const timer =
        document.querySelector('.pomo-timer h1');

    const startBtn =
        document.querySelector('.start-timer');

    const pauseBtn =
        document.querySelector('.pause-timer');

    const resetBtn =
        document.querySelector('.reset-timer');

    const session =
        document.querySelector('.session');

    let isWorkSession = true;

    let totalSeconds = 25 * 60;

    let timerInterval = null;

    function updateTimer() {

        const minutes =
            Math.floor(totalSeconds / 60);

        const seconds =
            totalSeconds % 60;

        timer.innerHTML =
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    }

    function startTimer() {

        clearInterval(timerInterval);

        timerInterval = setInterval(function () {

            if (totalSeconds > 0) {

                totalSeconds--;

                updateTimer();

            }

            else {

                clearInterval(timerInterval);

                if (isWorkSession) {

                    isWorkSession = false;

                    session.innerHTML =
                        'Break Time';

                    totalSeconds = 5 * 60;

                }

                else {

                    isWorkSession = true;

                    session.innerHTML =
                        'Work Session';

                    totalSeconds = 25 * 60;

                }

                updateTimer();

            }

        }, 1000);

    }

    function pauseTimer() {

        clearInterval(timerInterval);

    }

    function resetTimer() {

        clearInterval(timerInterval);

        isWorkSession = true;

        totalSeconds = 25 * 60;

        session.innerHTML = 'Work Session';

        updateTimer();

    }

    updateTimer();

    startBtn.addEventListener('click', startTimer);

    pauseBtn.addEventListener('click', pauseTimer);

    resetBtn.addEventListener('click', resetTimer);

}

pomodoroTimer();







// ============================================
// WEATHER + DATE + TIME
// ============================================

function weatherFunctionality() {

    // PUT YOUR WEATHER API KEY HERE
    const apiKey = '5f51e141ef584fc4867204011261305';

    // CHANGE CITY HERE
    const city = 'Jammu';

    // DATE & TIME
    const header1Time =
        document.querySelector('.header1 h1');

    const header1Date =
        document.querySelector('.header1 h2');

    const header1City =
        document.querySelector('.header1 h4');

    // WEATHER
    const header2Temp =
        document.querySelector('.header2 h2');

    const header2Condition =
        document.querySelector('.header2 h4');

    const precipitation =
        document.querySelector('.precipitation');

    const humidity =
        document.querySelector('.humidity');

    const wind =
        document.querySelector('.wind');



    // ====================================
    // FETCH WEATHER
    // ====================================

    async function fetchWeather() {

        try {

            const response = await fetch(
                `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`
            );

            const data = await response.json();

            console.log(data);

            if (data.error) {

                header2Temp.innerHTML = 'N/A';

                header2Condition.innerHTML =
                    data.error.message;

                return;

            }

            header1City.innerHTML =
                data.location.name;

            header2Temp.innerHTML =
                `${data.current.temp_c}°C`;

            header2Condition.innerHTML =
                data.current.condition.text;

            precipitation.innerHTML =
                `Precipitation: ${data.current.precip_mm} mm`;

            humidity.innerHTML =
                `Humidity: ${data.current.humidity}%`;

            wind.innerHTML =
                `Wind: ${data.current.wind_kph} km/h`;

        }

        catch (error) {

            console.log(error);

            header2Temp.innerHTML = 'N/A';

            header2Condition.innerHTML =
                'Weather Error';

        }

    }



    // ====================================
    // DATE & TIME
    // ====================================

    function updateDateTime() {

        const days = [
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday'
        ];

        const months = [
            'January',
            'February',
            'March',
            'April',
            'May',
            'June',
            'July',
            'August',
            'September',
            'October',
            'November',
            'December'
        ];

        const now = new Date();

        // DATE
        const day =
            now.getDate();

        const month =
            months[now.getMonth()];

        const year =
            now.getFullYear();

        header1Date.innerHTML =
            `${day} ${month} ${year}`;

        // TIME
        let hours =
            now.getHours();

        const minutes =
            now.getMinutes();

        const seconds =
            now.getSeconds();

        const ampm =
            hours >= 12 ? 'PM' : 'AM';

        hours = hours % 12;

        if (hours === 0) {
            hours = 12;
        }

        header1Time.innerHTML =
            `${days[now.getDay()]}, ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} ${ampm}`;

    }

    fetchWeather();

    updateDateTime();

    // UPDATE TIME EVERY SECOND
    setInterval(updateDateTime, 1000);

    // UPDATE WEATHER EVERY 10 MIN
    setInterval(fetchWeather, 600000);

}

weatherFunctionality();




function dailyGoals() {

    let goals =
        JSON.parse(localStorage.getItem('dailyGoals')) || [];

    let streak =
        JSON.parse(localStorage.getItem('goalStreak')) || 0;

    const goalForm =
        document.querySelector('.goal-form');

    const goalInput =
        document.querySelector('#goal-input');

    const goalCategory =
        document.querySelector('#goal-category');

    const goalsContainer =
        document.querySelector('.goals-container');

    const progressText =
        document.querySelector('.goal-progress');

    const progressFill =
        document.querySelector('.progress-fill');

    const streakText =
        document.querySelector('.streak');



    // ====================================
    // RENDER GOALS
    // ====================================

    function renderGoals() {

        let sum = '';

        goals.forEach(function (goal, idx) {

            sum += `
            
            <div class="goal-card">

                <div class="goal-left">

                    <input
                        type="checkbox"
                        class="goal-check"
                        id="${idx}"
                        ${goal.completed ? 'checked' : ''}
                    >

                    <div>

                        <h3 class="${goal.completed ? 'completed' : ''}">
                            ${goal.text}
                        </h3>

                        <p>
                            ${goal.category}
                        </p>

                    </div>

                </div>

                <button
                    class="delete-goal"
                    id="${idx}"
                >
                    Delete
                </button>

            </div>
            
            `;

        });

        goalsContainer.innerHTML = sum;

        localStorage.setItem(
            'dailyGoals',
            JSON.stringify(goals)
        );

        updateProgress();

        // ============================
        // COMPLETE GOAL
        // ============================

        document.querySelectorAll('.goal-check')
            .forEach(function (check) {

                check.addEventListener('change', function () {

                    goals[check.id].completed =
                        !goals[check.id].completed;

                    checkAllCompleted();

                    renderGoals();

                });

            });



        // ============================
        // DELETE GOAL
        // ============================

        document.querySelectorAll('.delete-goal')
            .forEach(function (btn) {

                btn.addEventListener('click', function () {

                    goals.splice(btn.id, 1);

                    renderGoals();

                });

            });

    }



    // ====================================
    // UPDATE PROGRESS
    // ====================================

    function updateProgress() {

        const completedGoals =
            goals.filter(goal => goal.completed).length;

        const totalGoals =
            goals.length;

        progressText.innerHTML =
            `${completedGoals} / ${totalGoals} Completed`;

        let progressPercent = 0;

        if (totalGoals > 0) {

            progressPercent =
                (completedGoals / totalGoals) * 100;

        }

        progressFill.style.width =
            `${progressPercent}%`;

    }



    // ====================================
    // STREAK
    // ====================================

    function checkAllCompleted() {

        if (goals.length === 0) return;

        const allCompleted =
            goals.every(goal => goal.completed);

        if (allCompleted) {

            streak++;

            localStorage.setItem(
                'goalStreak',
                JSON.stringify(streak)
            );

            streakText.innerHTML =
                `🔥 Streak: ${streak} Days`;

            alert('Excellent! All goals completed 🎉');

        }

    }



    // ====================================
    // ADD GOAL
    // ====================================

    goalForm.addEventListener('submit', function (e) {

        e.preventDefault();

        if (goalInput.value.trim() === '') return;

        goals.push({

            text: goalInput.value,

            category: goalCategory.value,

            completed: false

        });

        renderGoals();

        goalInput.value = '';

    });



    // INITIAL RENDER
    streakText.innerHTML =
        `🔥 Streak: ${streak} Days`;

    renderGoals();

}

dailyGoals();


// ============================================
// CHANGE THEME
// ============================================

function changeTheme() {

    const theme =
        document.querySelector('.theme');

    const rootElement =
        document.documentElement;

    let flag = 0;

    theme.addEventListener('click', function () {

        if (flag === 0) {

            rootElement.style.setProperty('--pri', '#F8F4E1');
            rootElement.style.setProperty('--sec', '#222831');
            rootElement.style.setProperty('--tri1', '#948979');
            rootElement.style.setProperty('--tri2', '#393E46');

            flag = 1;

        }

        else if (flag === 1) {

            rootElement.style.setProperty('--pri', '#F1EFEC');
            rootElement.style.setProperty('--sec', '#030303');
            rootElement.style.setProperty('--tri1', '#D4C9BE');
            rootElement.style.setProperty('--tri2', '#123458');

            flag = 2;

        }

        else {

            rootElement.style.setProperty('--pri', '#F8F4E1');
            rootElement.style.setProperty('--sec', '#381c0a');
            rootElement.style.setProperty('--tri1', '#FEBA17');
            rootElement.style.setProperty('--tri2', '#74512D');

            flag = 0;

        }

    });

}

changeTheme();