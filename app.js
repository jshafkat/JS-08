let images = Array.from(document.querySelectorAll(".img img"));

let previewImgBody = document.querySelector(".preview");
let childImgPreview = document.querySelector(".child_img img");

let closeBtn = document.querySelector(".close");
let nextBtn = document.querySelector(".next");
let previousBtn = document.querySelector(".previous");

let currentIndex = 0;

// Open Preview
images.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        previewImgBody.classList.add("active");
        childImgPreview.src = images[currentIndex].src;
    });
});

// Next Button
nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    childImgPreview.src = images[currentIndex].src;
});

// Previous Button
previousBtn.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    childImgPreview.src = images[currentIndex].src;
});

// Close Preview
closeBtn.addEventListener("click", () => {
    previewImgBody.classList.remove("active");
});