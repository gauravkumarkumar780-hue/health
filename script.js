function calculateBMI() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    weight = Number(weight);
    height = Number(height);

    if (weight === 0 || height === 0 || isNaN(weight) || isNaN(height)) {
        document.getElementById("result").innerHTML = "Please enter valid values.";
        return;
    }

    let bmi = weight / (height * height);
    let status = "";

    if (bmi < 18.5) {
        status = "Underweight";
    } else if (bmi < 25) {
        status = "Normal Weight";
    } else if (bmi < 30) {
        status = "Overweight";
    } else {
        status = "Obese";
    }

    document.getElementById("result").innerHTML =
        "Your BMI is " + bmi.toFixed(2) + "<br>" + status;
}
function goHome() {
    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });
}

function goTips() {
    document.getElementById("tips").scrollIntoView({
        behavior: "smooth"
    });
}

function goBMI() {
    document.getElementById("bmi").scrollIntoView({
        behavior: "smooth"
    });
}
function calculateWater() {

    let weight = document.getElementById("waterWeight").value;

    if(weight == "" || weight <= 0){
        document.getElementById("waterResult").innerHTML =
        "Please enter a valid weight.";
        return;
    }

    let water = weight * 35;   // ml

    document.getElementById("waterResult").innerHTML =
    "💧 You should drink about <b>" +
    (water/1000).toFixed(1) +
    " Litres</b> of water daily.";
}
function checkSteps(){

let steps = document.getElementById("stepsInput").value;

if(steps=="" || steps<0){
document.getElementById("stepsResult").innerHTML =
"Enter valid steps.";
return;
}

document.getElementById("progressBar").value = steps;

if(steps>=10000){

document.getElementById("stepsResult").innerHTML =
"🎉 Excellent! Goal Completed.";

}

else{

let remain = 10000-steps;

document.getElementById("stepsResult").innerHTML =
"You need "+remain+" more steps.";

}

}
// Sleep Tracker
function checkSleep(){

    let sleep = Number(document.getElementById("sleepHours").value);

    if(sleep <= 0){
        document.getElementById("sleepResult").innerHTML =
        "Please enter valid hours.";
        return;
    }

    if(sleep >= 7 && sleep <= 9){
        document.getElementById("sleepResult").innerHTML =
        "✅ Great! You got enough sleep.";
    }
    else if(sleep < 7){
        document.getElementById("sleepResult").innerHTML =
        "😴 Try to sleep at least 7 hours.";
    }
    else{
        document.getElementById("sleepResult").innerHTML =
        "😌 Too much sleep can also affect health.";
    }
}


// Mood Tracker
function checkMood(){

    let mood = document.getElementById("mood").value;

    if(mood == ""){
        document.getElementById("moodResult").innerHTML =
        "Please select a mood.";
        return;
    }

    document.getElementById("moodResult").innerHTML =
    "Today's Mood: " + mood;
}


// Breathing Exercise
function startBreathing(){

    let text = document.getElementById("breathText");

    text.innerHTML = "🌬️ Breathe In...";

    setTimeout(function(){
        text.innerHTML = "😌 Hold...";
    },4000);

    setTimeout(function(){
        text.innerHTML = "💨 Breathe Out...";
    },8000);

    setTimeout(function(){
        text.innerHTML = "✅ Great Job!";
    },12000);
}


// Wellness Tips
let tips = [
"Drink plenty of water.",
"Walk at least 30 minutes today.",
"Take deep breaths to reduce stress.",
"Eat more fruits and vegetables.",
"Sleep 7-8 hours every night.",
"Take regular breaks from screens.",
"Practice gratitude every day."
];

function showTip(){

    let random = Math.floor(Math.random() * tips.length);

    document.getElementById("tipResult").innerHTML =
    tips[random];
}function checkProgress(){

    let tasks = document.querySelectorAll(".task");

    let completed = 0;

    tasks.forEach(function(task){
        if(task.checked){
            completed++;
        }
    });

    document.getElementById("healthProgress").value = completed;

    let percent = (completed / tasks.length) * 100;

    document.getElementById("progressText").innerHTML =
    "✅ Completed " + completed + " of " + tasks.length +
    " tasks (" + percent.toFixed(0) + "%)";
}