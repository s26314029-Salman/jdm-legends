const form = document.getElementById("speed-form");
const input = document.getElementById("kmh");
const result = document.getElementById("speed-result");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const speed = Number(input.value);

    if (input.value.trim() === "" ||
        !Number.isFinite(speed) || speed < 0) {

        result.textContent = "Please enter a valid speed.";
        return;
    }

    const mph = speed * 0.621371;

    result.textContent = mph.toFixed(2) + " MPH";

});

form.addEventListener("reset", function () {

    result.textContent = "";

});