//* --------- Render all courses dynamically --------- */
function renderCourses() {
    const container = document.getElementById('coursesContainer');
    if(!container) return;
    container.innerHTML='';
    courses.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `<h3>${course.title}</h3>
            <ol>${course.lessons.map(lesson => `<li>${lesson}</li>`).join('')}</ol>
            <button onclick="startQuiz(${course.id})" tabindex="0">Start Quiz</button>`;
        container.appendChild(card);
    });
}


// Start Quiz
function startQuiz(courseId) {
    localStorage.setItem('currentCourse', courseId);
    window.location.href = 'quiz.html';
}


/* --------- Simulate asynchronous quiz loading --------- */
function loadQuizData(){
    return new Promise(resolve=>{
                setTimeout(()=>{
                    resolve("loaded");
                },500);
});
}

/* --------- Render quiz questions dynamically --------- */
async function renderQuiz() {
    const courseId = parseInt(localStorage.getItem('currentCourse'));
    const quiz = quizzes.find(q => q.courseId === courseId);
    if (!quiz) return;

    const container = document.getElementById('quizContainer');
    if(!container) return;
    container.innerHTML = '';
    
    await loadQuizData();// Simulate async loading

    quiz.questions.forEach((question, questionIndex) => {
    const questionContainer = document.createElement('div');
    questionContainer.className = 'question';
    questionContainer.innerHTML = `
      <p>${questionIndex + 1}. ${question.q}</p>
      ${question.options.map((option, optionIndex) => `
        <label for="q${questionIndex}${optionIndex}">
          <input id="q${questionIndex}${optionIndex}" type="radio" name="q${questionIndex}" value="${option}" onchange="selectAnswer()">
          ${option}
        </label><br>`).join('')}
    `;
    container.appendChild(questionContainer);
    });
}

/* --------- Submit quiz and calculate results --------- */
function submitQuiz() {
    const courseId = parseInt(localStorage.getItem('currentCourse'));
    const quiz = quizzes.find(q => q.courseId === courseId);
    let score = 0;
    let unanswered=false;

    quiz.questions.forEach((q, idx) => {
    const selected = document.querySelector(`input[name="q${idx}"]:checked`);
    if(!selected){
        unanswered=true;
    }
    if (selected && selected.value === q.answer) score++;
    });
    if(unanswered){
        document.getElementById("results").innerHTML=
        "<p style='color:red;text-align:center;'>Please answer all questions</p>";
        return;
    }

    const percentage = calculatePercentage(score,quiz.questions.length).toFixed(2);

    // Grade calculation using if-else
    let grade;
    if (percentage >= 90) grade = 'A';
    else if (percentage >= 75) grade = 'B';
    else if (percentage >= 50) grade = 'C';
    else grade = 'F';

    // Feedback using switch statement
    let feedback;
    switch(grade) {
        case 'A': feedback = "Excellent!"; break;
        case 'B': feedback = "Good job!"; break;
        case 'C': feedback = "Average performance"; break;
        case 'F': feedback = "You need improvement"; break;
    }

    // Display results dynamically
   document.getElementById('results').innerHTML = `
        <div class="quiz-results-card">
            <h3>Quiz Results</h3>
            <p><strong>Score:</strong> ${score}/${quiz.questions.length} (${percentage}%)</p>
            <p><strong>Grade:</strong> ${grade}</p>
            <p><strong>Feedback:</strong> ${feedback}</p>
        </div>`;

        // Save results to localStorage
        localStorage.setItem("lastScore",score);
        localStorage.setItem("lastPercentage",percentage);
        localStorage.setItem("lastGrade",grade);
        localStorage.setItem("lastFeedback",feedback);

    // Update completed courses
    let completed = JSON.parse(localStorage.getItem('completedCourses') || "[]");
    if (!completed.includes(courseId)) completed.push(courseId);
    localStorage.setItem('completedCourses', JSON.stringify(completed));

    updateProgress();
    setTimeout(()=>{
    window.location.href="dashboard.html";
    },5500);
}

/* ---------Update course completion progress---------- */
function updateProgress() {
    const total = courses.length;
    const completed = JSON.parse(localStorage.getItem('completedCourses') || "[]").length;
    const progress = document.getElementById('courseProgress');
    const progressText = document.getElementById('progressPercentage');

    if (progress) {
        const percentage = ((completed / total) * 100).toFixed(0);
        progress.value = percentage;
        if (progressText) progressText.textContent = `${percentage}%`;
    }
}

/* ----------Learner profile data--------------*/
// const learner={
// name:"Adapa Krishnaprasad",
// email:"krishnaprasadadapa912@gmail.com",
// track:"Frontend Development"
// };


function saveProfile(){
    const name=document.getElementById("name").value.trim();
    const email=document.getElementById("email").value.trim();
    const track=document.getElementById("track").value.trim();
    if(name==="" || email==="" || track===""){
        alert("Please fill all fields");
        return;
    }
    const learner={name,email,track};
    localStorage.setItem("learner",JSON.stringify(learner));
    renderProfile();
}
function saveLearner(name,email,track){
    localStorage.setItem("learner",
        JSON.stringify({name,email,track})
    );
}


/* --------- Render profile page dynamically --------- */
function renderProfile() {
    const completed = JSON.parse(localStorage.getItem('completedCourses') || "[]");

    const learner = JSON.parse(localStorage.getItem("learner")) || {
        name:"Not provided",
        email:"Not provided",
        track:"Not selected"
    };

    const container = document.getElementById('profileContainer');
    if(!container) return;
    container.innerHTML = `
        <div class="profile-grid">
            <div class="profile-card">
                <h3>Learner Details</h3>
                <p><b>Name:</b> ${learner.name}</p>
                <p><b>Email:</b> ${learner.email}</p>
                <p><b>Learning Track:</b> ${learner.track}</p>
            </div>
            <div class="profile-card">
                <h3>Last Quiz Result</h3>
                <p><b>Score:</b> ${localStorage.getItem("lastScore") || 0}</p>
                <p><b>Percentage:</b> ${localStorage.getItem("lastPercentage") || 0}%</p>
                <p><b>Grade:</b> ${localStorage.getItem("lastGrade") || "N/A"}</p>
                <p><b>Feedback:</b> ${localStorage.getItem("lastFeedback") || "No quiz attempted"}</p>
            </div>
        </div>
         <div class="profile-card" style="margin-top:20px;">
            <h3>Completed Courses</h3>
            <p>${completed.map(id => courses.find(c=>c.id===id)?.title).join(", ") || "None"}</p>
        </div>`;
    updateProgress();
}
function calculateGrade(p){
    if(p>=90)return 'A';
    else if(p>=75)return 'B';
    else if(p>=50)return 'C';
    else return 'F';
}

function calculatePercentage(score,total){
    return ((score/total)*100);
}

function passFail(p){
    if(p>=50)return true;
    else return false;
}

// Export functions for Jest testing
if(typeof module!=="undefined"){
    module.exports={calculateGrade,calculatePercentage,passFail};
}

/* --------- Event when user selects an answer --------- */
function selectAnswer(){
    document.getElementById("results").innerHTML="";
}

/* --------- Reset progress button --------- */
function resetProgress(){
localStorage.removeItem('completedCourses');
location.reload();
}