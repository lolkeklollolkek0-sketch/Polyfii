const categoryScreen = document.getElementById("category-screen");

const taskScreen = document.getElementById("task-screen");

const finishScreen = document.getElementById("finish-screen");


const categoryButtons = document.querySelectorAll(".category-card");


const taskText = document.getElementById("task-text");

const taskNumber = document.getElementById("task-number");

const taskInput = document.getElementById("task-input");

const checkTaskButton = document.getElementById("check-task");

const taskResult = document.getElementById("task-result");


const backCategoriesButton = document.getElementById("back-categories");

const finalScore = document.getElementById("final-score");





let currentTasks = [];

let currentTaskIndex = 0;

let currentScore = polyfiProgress.score;





function openCategory(category) {


    if(category === "random") {


        currentTasks = [

            ...tasksData.image,

            ...tasksData.story,

            ...tasksData.bug

        ];



        currentTasks.sort(() => Math.random() - 0.5);



        currentTasks = currentTasks.slice(0,5);


    } else {


        currentTasks = tasksData[category].slice(0,5);


    }



    currentTaskIndex = 0;


    categoryScreen.classList.add("hidden");


    taskScreen.classList.remove("hidden");



    showTask();


}






function showTask() {


    const task = currentTasks[currentTaskIndex];


    taskNumber.textContent =
        "Задание " + (currentTaskIndex + 1);



    taskText.textContent =
        task.text;



    taskInput.value = "";


    taskResult.textContent = "";


}
categoryButtons.forEach((button) => {


    button.addEventListener("click", () => {


        const category = button.dataset.category;


        openCategory(category);


    });


});





backCategoriesButton.addEventListener("click", () => {


    finishScreen.classList.add("hidden");


    categoryScreen.classList.remove("hidden");


});
checkTaskButton.addEventListener("click", () => {


    const userAnswer = taskInput.value.toLowerCase();


    const task = currentTasks[currentTaskIndex];
    if(!task){
    return;
}


    const correct = task.answers.every((answer) => {


        return userAnswer.includes(answer.toLowerCase());


    });




    if(correct) {


        taskInput.classList.add("correct");


        taskResult.textContent = "Правильно! 🎉";

        taskResult.style.color = "green";



        currentScore++;



        setTimeout(() => {


            taskInput.classList.remove("correct");



            currentTaskIndex++;



            if(currentTaskIndex < 5) {


                showTask();


            } else {


                finishTask();


            }


        },1000);




    } else {


        taskInput.classList.add("wrong");


        taskResult.textContent =
            "Неправильно. Попробуй ещё раз.";


        taskResult.style.color = "red";



        setTimeout(() => {


            taskInput.classList.remove("wrong");


        },500);


    }



});
function finishTask() {


    taskScreen.classList.add("hidden");


    finishScreen.classList.remove("hidden");



    finalScore.textContent =
        "Счёт: " + currentScore + " из 5";



    polyfiProgress.score += currentScore;


    saveProgress();


}
loadProgress();