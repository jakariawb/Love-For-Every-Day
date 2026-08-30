const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const successModal = document.getElementById("successModal");

const callBtn = document.getElementById("callBtn");
const closeBtn = document.getElementById("closeBtn");

const wrapper = document.querySelector(".wrapper");

const heartsContainer = document.querySelector(".hearts");


// =========================
// PHONE NUMBER
// =========================

const phoneNumber = "+880 1846-056809";


// =========================
// YES BUTTON
// =========================

yesBtn.addEventListener("click", () => {

    successModal.classList.add("show");

    createHeartExplosion();

});


// =========================
// CALL BUTTON
// =========================

callBtn.addEventListener("click", () => {

    window.location.href = `tel:${phoneNumber}`;

});


// =========================
// CLOSE MODAL
// =========================

closeBtn.addEventListener("click", () => {

    successModal.classList.remove("show");

});


// =========================
// NO BUTTON — শুধু MOVE করবে, ক্লিক ইফেক্ট দেখাবে না
// =========================

function moveNoButton() {

    const wrapperRect = wrapper.getBoundingClientRect();
    const buttonRect = noBtn.getBoundingClientRect();

    const padding = 10;

    // Maximum position
    const maxX = Math.max(
        padding,
        wrapperRect.width - buttonRect.width - padding
    );

    const maxY = Math.max(
        padding,
        wrapperRect.height - buttonRect.height - padding
    );

    // Random position
    const randomX =
        padding + Math.random() * (maxX - padding);

    const randomY =
        padding + Math.random() * (maxY - padding);

    // Make absolute
    noBtn.style.position = "absolute";

    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;

    // Motion animation
    noBtn.animate(
        [
            { transform: "translateX(0) scale(1) rotate(0deg)" },
            { transform: "translateX(-20px) scale(1.1) rotate(-5deg)" },
            { transform: "translateX(20px) scale(1.1) rotate(5deg)" },
            { transform: "translateX(-10px) scale(1.05) rotate(-3deg)" },
            { transform: "translateX(0) scale(1) rotate(0deg)" }
        ],
        {
            duration: 500,
            easing: "ease-out"
        }
    );
}

// ক্লিক/টাচ করলে বাটন সরে যাবে, কিন্তু native "pressed" ভিজ্যুয়াল দেখাবে না
function handleNoInteraction(e) {

    e.preventDefault();
    e.stopPropagation();

    noBtn.blur();

    moveNoButton();

}

// Desktop hover
noBtn.addEventListener("mouseenter", moveNoButton);

// Click (desktop + mobile)
noBtn.addEventListener("click", handleNoInteraction);

// Mobile touch
noBtn.addEventListener(
    "touchstart",
    handleNoInteraction,
    { passive: false }
);


// =========================
// FLOATING HEARTS
// =========================

function createFloatingHeart() {

    const heart =
        document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * 100 + "%";


    heart.style.fontSize =
        15 + Math.random() * 25 + "px";


    const duration =
        4 + Math.random() * 5;


    heart.style.animationDuration =
        duration + "s";


    heartsContainer.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, duration * 1000);

}


setInterval(createFloatingHeart, 700);


// =========================
// HEART EXPLOSION
// =========================

function createHeartExplosion() {

    for (let i = 0; i < 25; i++) {

        const heart =
            document.createElement("div");

        heart.classList.add("floating-heart");

        heart.innerHTML = "❤️";

        heart.style.left = "50%";

        heart.style.bottom = "45%";

        heart.style.fontSize =
            15 + Math.random() * 25 + "px";


        heart.style.animationDuration =
            2 + Math.random() * 2 + "s";


        heart.style.transform =
            `translateX(${Math.random() * 300 - 150}px)`;


        heartsContainer.appendChild(heart);


        setTimeout(() => {

            heart.remove();

        }, 4000);

    }

}