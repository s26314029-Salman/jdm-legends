document.addEventListener("DOMContentLoaded", function () {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !("IntersectionObserver" in window)) {
        return;
    }

    const elements = document.querySelectorAll(
        ".car-collection li, #speed-converter, .home .body, #jdm-more, .about-section, .jdm-about > img, .car-detail, .gallery-card, .profile-section, .profile-banner"
    );

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-visible");
                observer.unobserve(entry.target);
            }

        });

    }, { threshold: 0.1 });

    elements.forEach(function (element) {
        element.classList.add("reveal");
        observer.observe(element);
    });

});