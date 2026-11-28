const globe = document.querySelector("#globe");
const button = document.querySelector("#shake");
const message = document.querySelector("#message");

const messages = [
    "May you have a Merry Christmas and a Happy New Year!",
    "Have a jolly holiday!",
    "Hope you have a happy holiday season",
    "May your days be merry and bright",
    "Seasonal greetings!",
    "Wishing you a peaceful and joyful holiday season",
    "Warm wishes for Christmas",
    "Enjoy a festive and merry Christmas"
];

button.addEventListener("click", () => {
    globe.classList.add("shaking");
    setTimeout(() => globe.classList.remove("shaking"), 600);

    const pick = Math.floor(Math.random() * messages.length);
    message.textContent = messages[pick]
});


