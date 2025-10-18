const imageContainerEl = document.querySelector(".image-container");
const btnEl = document.querySelector(".btn");

btnEl.addEventListener("click", () => {
    // Defines how many new images to add each time the button is clicked.
    let imageNum = 10; 
    addNewImages(imageNum);
});

function addNewImages(count) {
    for (let index = 0; index < count; index++) {
        const newImgEl = document.createElement("img");
        newImgEl.src = `https://picsum.photos/300?random=${Math.floor(Math.random() * 2000)}`;

        imageContainerEl.appendChild(newImgEl);
    }
}