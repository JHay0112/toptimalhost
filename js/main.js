/*
    js/main.js
    Author: Jordan Hay
*/

// Sleep function
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Slideshow
async function runSlideShow() {
    images = [
        "holly.jpg",
        "elaine.jpg",
        "heaphy.jpg",
        "phaedra.jpg"
    ];

    sideImg = document.getElementById("side-img");

    imageURL = "url('img/";
    imageURL = imageURL.concat(images[0], "')");

    for(var i = 0; i <= images.length; i++) {
        if(i >= images.length) {
            i = 0;
        }
        sideImg.style.animation = "slideshow-slide-out 0.7s forwards";
        await sleep(700);
        sideImg.style.backgroundImage = "url(\"img/".concat(images[i], "\")");
        sideImg.style.animation = "slideshow-slide-in 0.7s forwards";
        await sleep(8000);
    }

}