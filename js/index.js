
const body = document.querySelector("body");

const newFooter = document.createElement("footer");
body.appendChild(newFooter);

const today = new Date();
const thisYear = today.getFullYear();

const footer = document.querySelector("footer");

const copyright = document.createElement("p");
copyright.innerHTML = `© Kenady Helm ${thisYear}`;

footer.appendChild(copyright);
console.log("JavaScript is working!");


const skills = [
    "JavaScript",
    "HTML",
    "CSS",
    "Git",
    "GitHub",
    "Visual Studio Code"
];

const skillsSection = document.getElementById("Skills");

const skillsList = skillsSection.querySelector("ul");

for (let i = 0; i < skills.length; i++) {
    const skill = document.createElement("li");
    skill.innerText = skills[i];
    skillsList.appendChild(skill);
}

const messageForm = document.querySelector('form[name="leave_message"]');

messageForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const usersName = event.target.usersName.value;
    const usersEmail = event.target.usersEmail.value;
    const usersMessage = event.target.usersMessage.value;

    console.log(usersName, usersEmail, usersMessage);

    const messageSection = document.getElementById("messages");
    const messageList = messageSection.querySelector("ul");

    const newMessage = document.createElement("li");

    newMessage.innerHTML = '<a></a> <span></span>';
    newMessage.querySelector("a").href = `mailto:${usersEmail}`;
    newMessage.querySelector("a").textContent = usersName;
    newMessage.querySelector("span").textContent = usersMessage;

    const removeButton = document.createElement("button");
    removeButton.innerText = "remove";
    removeButton.type = "button";

    removeButton.addEventListener("click", function() {
        const entry = removeButton.parentNode;
        entry.remove();
    });

    newMessage.appendChild(removeButton);
    messageList.appendChild(newMessage);

    messageForm.reset();
});

// Fetch GitHub repositories
fetch("https://api.github.com/users/KenadyH/repos")
    .then(function(response) {
        if (!response.ok) {
            throw new Error("Unable to fetch repositories");
        }
        return response.json();
    })
    .then(function(data) {

        // Hide unwanted repositories
        const repositories = data.filter(function(repo) {
            return repo.name !== "GOAT-PROJECT" &&
                   repo.name !== "Kenady-Portfolio";
        });

        const projectSection = document.querySelector("#Projects");
        const projectList = projectSection.querySelector("ul");

        projectList.innerHTML = "";

        // Create clickable project cards
        for (let i = 0; i < repositories.length; i++) {
            const project = document.createElement("li");
            const projectLink = document.createElement("a");

           if (repositories[i].name === "BCCA-GOAT-PROJECT") {
    projectLink.textContent = "GOAT Project";
} else if (repositories[i].name === "style-board") {
    projectLink.textContent = "Style Board";
} else if (repositories[i].name === "DICE-GAME") {
    projectLink.textContent = "Dice Game";
} else if (repositories[i].name === "Weather-App-master") {
    projectLink.textContent = "Weather App";
} else if (repositories[i].name === "Kenady-Helm-JS-Intro-26.4") {
    projectLink.textContent = "Code the Dream Portfolio";
} else {
    projectLink.textContent = repositories[i].name;
}
            projectLink.href = repositories[i].html_url;
            projectLink.target = "_blank";
            projectLink.rel = "noopener noreferrer";

            project.appendChild(projectLink);
            projectList.appendChild(project);
        }
    })
    .catch(function(error) {
        console.error(error);
        document.querySelector("#Projects ul").textContent =
            "Unable to load GitHub repositories.";
    });