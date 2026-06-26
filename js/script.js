// ===============================
// Active Navbar Link
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {
            link.classList.add("active");
        }

    });

});


// ===============================
// Typing Effect
// ===============================

const text = "Aspiring App Developer";
const typingText = document.querySelector(".hero-text h2");

let i = 0;

typingText.innerHTML = "";

function typeEffect(){

    if(i < text.length){

        typingText.innerHTML += text.charAt(i);

        i++;

        setTimeout(typeEffect,80);

    }

}

window.onload = typeEffect;


// ===============================
// Scroll Reveal Animation
// ===============================

const cards = document.querySelectorAll(".card");

function revealCards(){

    const triggerBottom = window.innerHeight * 0.85;

    cards.forEach(card=>{

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < triggerBottom){

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }

    });

}

cards.forEach(card=>{

    card.style.opacity="0";
    card.style.transform="translateY(40px)";
    card.style.transition=".7s";

});

window.addEventListener("scroll",revealCards);

revealCards();