// Standard routines for school days (Monday to Friday)
const weekdayRoutine = {
    morning: {
        label: "🎒 Weekday Return From School",
        startHour: 14,
        endHour: 16,
        reward: "🎮 30 Minutes Screen Time",
        tasks: ["Finish Water Bottle", "Change Out Uniform", "Bring Uniform to Laundry", "Bring Snack Box to Sink", "Empty Out Bag To Lay Out Worksheets On Dining Table"]
    },
    afternoon: {
        label: "🏠 Weekday Afternoon Flow",
        startHour: 16,
        endHour: 19,
        reward: "🎮 30 Minutes Screen Time",
        tasks: ["Eat Snack / Fruits", "Do Worksheets / Practice Spelling / Ting Xie for 25 Minutes"]
    },
    evening: {
        label: "🌙 Weekday Night Wind Down",
        startHour: 19,
        endHour: 22,
        reward: "📖 Reading / 📻 Yoto",
        tasks: ["Dinner", "Shower", "Drink Milk", "Brush Teeth", "Pack School / Tuition Bag For Tomorrow", "Fill Water Bottle"]
    }
};

// Finish homework on Fridays so weekends are fun 
const fridayRoutine = {
    morning: {
        label: "🎒 Weekday Return From School",
        startHour: 14,
        endHour: 16,
        reward: "🎮 30 Minutes Screen Time",
        tasks: ["Finish Water Bottle", "Change Out Uniform", "Bring Uniform to Laundry", "Bring Snack Box to Sink", "Empty Out Bag To Lay Out Worksheets On Dining Table"]
    },
    afternoon: {
        label: "🏠 Weekday Afternoon Flow",
        startHour: 16,
        endHour: 19,
        reward: "🎮 30 Minutes Screen Time",
        tasks: ["Eat Snack / Fruits", "Do Worksheets / Practice Spelling / Ting Xie for 25 Minutes"]
    },
    evening: {
        label: "✨ Weekend Night Wind Down",
        startHour: 19,
        endHour: 22.5, // Bedtime is slightly later on weekends
        reward: "✨ Late Bedtime (30 mins extra!) + 🎲 Board Game Night",
        tasks: ["Dinner", "Pack Up Toys", "Shower", "Drink Milk", "Brush Teeth", "Fill Water Bottle"]
    }
};

// Fun, lighter routines for Saturdays
const saturdayRoutine = {
    morning: {
        label: "🥞 Weekend Morning Fun",
        startHour: 6,
        endHour: 12,
        reward: "🎮 1.5 Hours Screen Time (Weekend Bonus!)",
        tasks: ["Eat Breakfast", "Change Out Pajamas", "Go Playground for 15 mins"]
    },
    afternoon: {
        label: "🌳 Weekend Afternoon Flow",
        startHour: 12,
        endHour: 19,
        reward: "🍿 Free Movie Time",
        tasks: ["Eat Lunch", "Finish Water Bottle", "Do Worksheets / Practice Spelling / Ting Xie for 25 Minutes", "Clean Out Bag" ]
    },
    evening: {
        label: "✨ Weekend Night Wind Down",
        startHour: 19,
        endHour: 22.5, // Bedtime is slightly later on weekends
        reward: "✨ Late Bedtime (30 mins extra!) + 🎲 Board Game Night",
        tasks: ["Dinner", "Pack Up Toys", "Shower", "Drink Milk", "Brush Teeth", "Fill Water Bottle"]
    }
};

// Sunday but there's school the next day
const sundayRoutine = {
    morning: {
        label: "🥞 Weekend Morning Fun",
        startHour: 6,
        endHour: 12,
        reward: "🎮 1.5 Hours Screen Time (Weekend Bonus!)",
        tasks: ["Eat Breakfast", "Change Out Pajamas", "Go Playground for 15 mins"]
    },
    afternoon: {
        label: "🌳 Weekend Afternoon Flow",
        startHour: 12,
        endHour: 19,
        reward: "🍿 Free Movie Time",
        tasks: ["Eat Lunch", "Finish Water Bottle", "Do iPad Pinyin for 25 Minutes", "Clean Room" ]
    },
    evening: {
        label: "✨ Weekend Night Wind Down",
        startHour: 19,
        endHour: 22,
        reward: "📖 Reading / 📻 Yoto",
        tasks: ["Dinner", "Shower", "Drink Milk", "Brush Teeth", "Pack School / Tuition Bag For Tomorrow", "Fill Water Bottle"]
    }
};

// Mapping each day of the week to its respective routine configuration
const daySchedules = {
    "Sunday": sundayRoutine,
    "Monday": weekdayRoutine,
    "Tuesday": weekdayRoutine,
    "Wednesday": weekdayRoutine,
    "Thursday": weekdayRoutine,
    "Friday": fridayRoutine,
    "Saturday": saturdayRoutine
};

let currentPhase = "";
let currentDay = "";


// Retrieve the current day of the week as a capitalized string (e.g., "Monday")
function getCurrentDayName() {
    return new Date().toLocaleDateString('en-US', { weekday: 'long' });
}

// Determine which active phase we are currently in
function getActivePhase() {
    const currentHour = new Date().getHours();
    const dayName = getCurrentDayName();
    const routineConfig = daySchedules[dayName];
    
    // Default fallback to evening routine during late night/early hours
    if (currentHour < 6) return "evening";

    for (const [phase, config] of Object.entries(routineConfig)) {
        if (currentHour >= config.startHour && currentHour < config.endHour) {
            return phase;
        }
    }
    
    // If we land in a scheduled downtime gap (e.g. 5:00 PM to 8:00 PM)
    return "downtime"; 
}


// Main rendering function to build UI layout and parse state
function renderApp() {
    const dayName = getCurrentDayName();
    const activePhase = getActivePhase();
    const routineConfig = daySchedules[dayName];
    
    // Create a key scoped to today's date so checklists reset daily
    const todayDateKey = new Date().toLocaleDateString('en-US'); // e.g. "6/28/2026"
    const storageKey = `checkedTasks_${todayDateKey}_${activePhase}`;

    // Update state tracking variables if we roll into a new phase or day
    if (currentPhase !== activePhase || currentDay !== dayName) {
        currentPhase = activePhase;
        currentDay = dayName;
    }

    // Update Heading & Clock
    document.getElementById("current-time").innerText = `${dayName}, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

    const checklistContainer = document.getElementById("checklist");
    const rewardCard = document.getElementById("reward-container");
    const rewardText = document.getElementById("reward-text");

    // Handle Downtime Gap (When no routines are scheduled)
    if (activePhase === "downtime") {
        document.getElementById("current-phase").innerText = "☕ Free Play / Downtime";
        checklistContainer.innerHTML = `<div class="task-item" style="opacity:0.7;">No active routine scheduled right now. Take a break!</div>`;
        rewardCard.className = "reward-card unlocked";
        rewardCard.querySelector(".reward-status").innerText = "🎉 Always Unlocked";
        rewardText.innerText = "Enjoy your free time!";
        return;
    }

    const config = routineConfig[activePhase];
    document.getElementById("current-phase").innerText = config.label;

    // Retrieve checked tasks for *this specific day's phase*
    const checkedTasks = JSON.parse(localStorage.getItem(storageKey)) || [];
    checklistContainer.innerHTML = "";

    config.tasks.forEach(task => {
        const isChecked = checkedTasks.includes(task);
        
        const taskRow = document.createElement("label");
        taskRow.className = `task-item ${isChecked ? 'completed' : ''}`;
        
        taskRow.innerHTML = `
            <input type="checkbox" ${isChecked ? 'checked' : ''}>
            <span>${task}</span>
        `;


        // Handle Checkbox Toggles
        const checkbox = taskRow.querySelector("input");
        checkbox.addEventListener("change", () => {
            let updatedChecked = JSON.parse(localStorage.getItem(storageKey)) || [];
            if (checkbox.checked) {
                updatedChecked.push(task);
            } else {
                updatedChecked = updatedChecked.filter(t => t !== task);
            }
            localStorage.setItem(storageKey, JSON.stringify(updatedChecked));
            renderApp(); // Re-render instantly to evaluate reward and styles
        });

        checklistContainer.appendChild(taskRow);
    });

    // Check if the reward has been unlocked
    const allCompleted = config.tasks.every(task => checkedTasks.includes(task));

    if (allCompleted && config.tasks.length > 0) {
        rewardCard.className = "reward-card unlocked";
        rewardCard.querySelector(".reward-status").innerText = "🎉 Reward Unlocked!";
        rewardText.innerText = config.reward;
    } else {
        rewardCard.className = "reward-card locked";
        rewardCard.querySelector(".reward-status").innerText = "🔒 Reward Locked";
        rewardText.innerText = "Complete your tasks to reveal your reward.";
    }
}

// Refresh the UI context every 10 seconds to maintain an accurate clock & phase check
setInterval(renderApp, 10000);

// Initialize instantly on launch
renderApp();