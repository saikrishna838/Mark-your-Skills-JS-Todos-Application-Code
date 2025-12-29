let skillList = [{
        skillName: "HTML",
        uniqueNo: 1,
    },
    {
        skillName: "CSS",
        uniqueNo: 2,
    },
    {
        skillName: "JavaScript",
        uniqueNo: 3,
    }
];




let skillsContainer = document.getElementById("skillsContainer");


let headingElement = document.createElement("h1");
headingElement.textContent = "Mark your Skills";
headingElement.classList.add("heading");
skillsContainer.appendChild(headingElement);

let listContainer = document.createElement("ul");
skillsContainer.appendChild(listContainer);




function createAndAppendSkill(skill) {

    let listItems = document.createElement("li");
    listItems.classList.add("d-flex", "flex-row", "ml-5", "mt-3");



    let inputElement = document.createElement("input");
    inputElement.type = "checkbox";
    inputElement.id = "checkbox" + skill.uniqueNo;
    inputElement.classList.add("input")


    let labelElement = document.createElement("label");
    labelElement.id = "label" + skill.uniqueNo;
    labelElement.textContent = skill.skillName;
    labelElement.setAttribute("for", "checkbox" + skill.uniqueNo);
    labelElement.classList.add("label-elements");



    function toggleSkillColor() {
        if (inputElement.checked) {
            labelElement.style.color = "green";
        } else {
            labelElement.style.color = "black";
        }
    }

    inputElement.addEventListener("change", toggleSkillColor);
    labelElement.addEventListener("click", (event) => {
        event.preventDefault(); // Prevent default label behavior
        inputElement.checked = !inputElement.checked; // Toggle checkbox state
        toggleSkillColor();
    });

    listItems.appendChild(inputElement);
    listItems.appendChild(labelElement);
    listContainer.appendChild(listItems);

}


for (let skill of skillList) {
    createAndAppendSkill(skill);
}