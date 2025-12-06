const sounds = {
    dog: "sounds/dog.mp3",
    clap: "sounds/clap.mp3",
    pop: "sounds/pop.mp3",
    laugh: "sounds/laugh.mp3"
};

const volumeSlider = document.getElementById("volume");
const muteBtn = document.getElementById("muteBtn");
let isMuted = false;

muteBtn.addEventListener("click", function () {

    if (isMuted === false) {
        isMuted = true;
        muteBtn.textContent = "Unmute";
    } else {
        isMuted = false;
        muteBtn.textContent = "Mute";
    }

});

const buttons = document.querySelectorAll("button[data-sound]");

for (let i = 0; i < buttons.length; i++) {

    buttons[i].addEventListener("click", function (e) {

        const name = e.target.getAttribute("data-sound");
        const audio = new Audio(sounds[name]);

        if (isMuted === true) {
            audio.volume = 0;
        } else {
            audio.volume = volumeSlider.value;
        }

        audio.play();
    });

}
