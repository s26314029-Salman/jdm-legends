document.addEventListener("DOMContentLoaded", function () {

    const message = "Welcome to the world of Japanese legends.";
    const welcome = document.getElementById("welcome-message");
    let i = 0;

    if (!welcome) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        welcome.textContent = message;
        return;
    }

    function typeMessage() {
        if (i < message.length) {
            welcome.textContent += message.charAt(i);
            i++;
            setTimeout(typeMessage, 60);
        }
    }

    typeMessage();

});