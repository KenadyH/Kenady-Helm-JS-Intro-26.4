const breedsButton = document.querySelector("#breedsButton");
const photoButton = document.querySelector("#photoButton");
const dogData = document.querySelector("#dogData");
const resultsTitle = document.querySelector("#resultsTitle");
const errorMessage = document.querySelector("#errorMessage");

function getDogBreeds() {
    dogData.innerHTML = "";
    errorMessage.textContent = "";
    resultsTitle.textContent = "Dog Breeds";

    fetch("https://dog.ceo/api/breeds/list/all")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to load dog breeds");
            }
            return response.json();
        })
        .then(function(data) {
            const breeds = Object.keys(data.message);
            const breedList = document.createElement("ul");

            for (let i = 0; i < breeds.length; i++) {
                const breed = document.createElement("li");
                breed.textContent = breeds[i];
                breedList.appendChild(breed);
            }

            dogData.appendChild(breedList);
        })
        .catch(function(error) {
            errorMessage.textContent = error.message;
            console.error(error);
        });
}

breedsButton.addEventListener("click", getDogBreeds);




function getRandomDog() {
    dogData.innerHTML = "";
    errorMessage.textContent = "";
    resultsTitle.textContent = "Random Dog Photo";

    fetch("https://dog.ceo/api/breeds/image/random")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to load dog photo");
            }
            return response.json();
        })
        .then(function(data) {
            const dogImage = document.createElement("img");
            dogImage.src = data.message;
            dogImage.alt = "Random dog photo";

            dogData.appendChild(dogImage);
        })
        .catch(function(error) {
            errorMessage.textContent = error.message;
            console.error(error);
        });
}

photoButton.addEventListener("click", getRandomDog);