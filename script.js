// Scroll Reveal Animation
window.addEventListener("scroll", reveal);

function reveal() {
    let reveals = document.querySelectorAll(".reveal");

    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        let revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {
            reveals[i].classList.add("active");
        }
    }
}

// Fade-in stagger animation
window.onload = () => {
    let fades = document.querySelectorAll(".fade-in");
    fades.forEach((el, index) => {
        el.style.animationDelay = (index * 0.2) + "s";
    });
};
