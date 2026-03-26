let habits = JSON.parse(localStorage.getItem("habits")) || [];
let streak = localStorage.getItem("streak") || 0;

displayHabits();

function addHabit() {

let input = document.getElementById("habitInput");
let habitText = input.value;

if(habitText === ""){
alert("Please enter a habit");
return;
}

let habit = {
text: habitText,
completed: false
};

habits.push(habit);

input.value = "";

saveData();

displayHabits();
}

function displayHabits(){

let list = document.getElementById("habitList");
list.innerHTML = "";

habits.forEach((habit,index) => {

let li = document.createElement("li");

li.innerHTML = `
<input type="checkbox"
${habit.completed ? "checked" : ""}
onchange="toggleHabit(${index})">

${habit.text}

<button onclick="deleteHabit(${index})">Delete</button>
`;

list.appendChild(li);

});

updateProgress();

}

function toggleHabit(index){

habits[index].completed = !habits[index].completed;

saveData();

displayHabits();

updateStreak();

updateAISuggestion();

}

function deleteHabit(index){

habits.splice(index,1);

saveData();

displayHabits();

}

function updateProgress(){

let completed = habits.filter(habit => habit.completed).length;

let total = habits.length;

let percent = total === 0 ? 0 : (completed / total) * 100;

document.getElementById("progressFill").style.width = percent + "%";

document.getElementById("progressText").innerText = Math.round(percent) + "% Completed";

}

function updateStreak(){

let allCompleted = habits.length > 0 && habits.every(habit => habit.completed);

if(allCompleted){
streak++;
localStorage.setItem("streak", streak);
}

document.getElementById("streakCount").innerText = streak;

}

function updateAISuggestion(){

let completed = habits.filter(habit => habit.completed).length;

let aiText = document.getElementById("aiText");

if(completed === 0){
aiText.innerText = "Start building good habits today!";
}
else if(completed === 1){
aiText.innerText = "Good start! Try completing more habits!";
}
else if(completed === 2){
aiText.innerText = "Great progress! Keep going!";
}
else if(completed >= 3){
aiText.innerText = "Excellent! You're building strong habits!";
}

}

function saveData(){
localStorage.setItem("habits", JSON.stringify(habits));
}