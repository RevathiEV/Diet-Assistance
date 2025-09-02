// Mobile Hamburger
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => navLinks.classList.toggle("show"));

// Hero Smooth Scroll
document.getElementById("get-started").addEventListener("click", () => {
  document.getElementById("topics").scrollIntoView({behavior:"smooth"});
});

// Example Topics
const topics = ["Weight Loss", "Muscle Gain", "Keto", "Vegan", "Diabetes", "Heart Health"];
const topicsContainer = document.getElementById("topics-container");
topics.forEach(topic => {
  const div = document.createElement("div");
  div.className = "topic";
  div.textContent = topic;
  div.addEventListener("click", () => div.classList.toggle("selected"));
  topicsContainer.appendChild(div);
});

// Search Topics
const topicSearch = document.getElementById("topic-search");
topicSearch.addEventListener("input", () => {
  const query = topicSearch.value.toLowerCase();
  document.querySelectorAll(".topic").forEach(topic => {
    topic.style.display = topic.textContent.toLowerCase().includes(query) ? "inline-block" : "none";
  });
});

// Save Topics
document.getElementById("save-topics").addEventListener("click", () => {
  alert("Topics saved! Now enter your personal details below.");
});

// BMI & Diet Calculation
document.getElementById("user-form").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("name").value;
  const gender = document.getElementById("gender").value;
  const age = parseInt(document.getElementById("age").value);
  const height = parseFloat(document.getElementById("height").value)/100; // meters
  const weight = parseFloat(document.getElementById("weight").value);
  const exercise = document.getElementById("exercise").value;

  // BMI Calculation
  const bmi = (weight / (height*height)).toFixed(1);

  // BMI Interpretation & Diet Suggestion
  let bmiStatus = "", dietSuggestion="", daysToLose="";
  if(bmi < 18.5){
    bmiStatus = "Underweight"; 
    dietSuggestion = "High protein and calorie-rich diet recommended.";
    daysToLose = "Gain weight gradually with 0.25-0.5 kg/week";
  } else if(bmi < 25){
    bmiStatus = "Normal"; 
    dietSuggestion = "Maintain a balanced diet with proteins, carbs, and fats.";
    daysToLose = "Maintain your weight.";
  } else if(bmi < 30){
    bmiStatus = "Overweight"; 
    dietSuggestion = "Reduce calories, focus on veggies, lean proteins, and whole grains.";
    daysToLose = Math.ceil((weight - 70)*7) + " days approx to reach normal BMI (assuming 0.5 kg/week loss)";
  } else {
    bmiStatus = "Obese"; 
    dietSuggestion = "Strict calorie control, high protein, low sugar and fat diet.";
    daysToLose = Math.ceil((weight - 70)*10) + " days approx to reach normal BMI (assuming 0.5 kg/week loss)";
  }

  // Exercise Suggestion
  let exerciseSuggestion = "";
  if(exercise=="cardio") exerciseSuggestion="30-45 mins of running, cycling, or swimming 4-5 days/week.";
  else if(exercise=="strength") exerciseSuggestion="Focus on weight training 3-4 days/week with proper rest.";
  else if(exercise=="flexibility") exerciseSuggestion="Yoga or stretching exercises 5-6 days/week.";
  else exerciseSuggestion="Mix cardio and strength exercises 4-5 days/week.";

  // Show result
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = `
    <h3>Hello ${name}!</h3>
    <p><strong>BMI:</strong> ${bmi} (${bmiStatus})</p>
    <p><strong>Diet Suggestion:</strong> ${dietSuggestion}</p>
    <p><strong>Approx Days to Reach Normal BMI:</strong> ${daysToLose}</p>
    <p><strong>Exercise Recommendation:</strong> ${exerciseSuggestion}</p>
  `;
});
