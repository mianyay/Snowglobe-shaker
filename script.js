const globe = document.querySelector("#globe");
const button = document.querySelector("#shake");
const message = document.querySelector("#message");
const snow = document.querySelector("#snow");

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

    snow_storm()
});

const snowflake_amount = 180;
for (let a = 0; a < snowflake_amount; a++) {
    const snowflake = document.createElement("div")
    snowflake.classList.add("snowflake");

    const size = Math.random() * 8 + 4;
    snowflake.style.width = size + "px";
    snowflake.style.height = size + "px";
    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.opacity = Math.random() * 0.5 + 0.5;
    snowflake.style.animationDuration = Math.random() * 5 + 5 + "s"

    snow.appendChild(snowflake)
}

function snow_storm() {
    const storm = 200;

    for (let a = 0; a < storm; a++) {
        const snowflake = document.createElement("div");
        snowflake.classList.add("snowflake");

        const size = Math.random() * 8 + 4;
        snowflake.style.width = size + "px";
        snowflake.style.height = size + "px";
        snowflake.style.left = Math.random() * 100 + "vw";
        snowflake.style.opacity = Math.random() * 0.5 + 0.5;

        snowflake.style.animationDuration = Math.random() * 1.5 + 1.5 + "s";
        snowflake.style.animationDelay = Math.random() * 0.5 + "s";
        snowflake.style.animationIterationCount = "1"

        snowflake.addEventListener("animationend", () => snowflake.remove());

        snow.appendChild(snowflake);
    }
}




