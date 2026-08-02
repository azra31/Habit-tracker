let habits = JSON.parse(localStorage.getItem("habits")) || [
    {
        name: "Wake up early",
        completed: false
    },
    {
        name: "Drink water",
        completed: false
    },
    {
        name: "Exercise",
        completed: false
    },
    {
        name: "Study / Learn",
        completed: false
    },
    {
        name: "Read a book",
        completed: false
    },
    {
        name: "Meditation",
        completed: false
    },
    {
        name: "Healthy meal",
        completed: false
    },
    {
        name: "Plan tomorrow",
        completed: false
    }
];


// Fixed number of daily habits
const dailyGoal = 8;


function saveHabits(){
    localStorage.setItem("habits", JSON.stringify(habits));
}



function addHabit(){

    let input = document.getElementById("habitInput");

    if(input.value.trim() === ""){
        return;
    }


    habits.push({
        name: input.value,
        completed: true
    });


    input.value = "";

    saveHabits();
    displayHabits();
}




function displayHabits(){

    let list = document.getElementById("habitList");

    list.innerHTML = "";


    habits.forEach((habit, index)=>{

        let li = document.createElement("li");


        li.innerHTML = `

        <span onclick="completeHabit(${index})"
        class="${habit.completed ? 'completed' : ''}">
        ${habit.name}
        </span>


        <button class="delete"
        onclick="deleteHabit(${index})">
        Delete
        </button>

        `;


        list.appendChild(li);

    });


    updateProgress();

}




function completeHabit(index){

    habits[index].completed =
    !habits[index].completed;


    saveHabits();
    displayHabits();

}




function deleteHabit(index){

    habits.splice(index,1);

    saveHabits();
    displayHabits();

}




function updateProgress(){

    let completed =
    habits.filter(habit => habit.completed).length;


    // Every completed habit = 12.5%
    let percentage =
    Math.round((completed / dailyGoal) * 100);


    // Prevent progress above 100%
    if(percentage > 100){
        percentage = 100;
    }


    document.getElementById("progress").style.width =
    percentage + "%";


    document.getElementById("progressText").innerHTML =
    percentage + "% of your day completed";

}



displayHabits();