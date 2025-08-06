let count = 0;

const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

function updateDisplay() {
    countDisplay.textContent = count;
    if (count > 0) {
        countDisplay.style.color = "green";
    } else if (count < 0) {
        countDisplay.style.color = "red";
    } else {
        countDisplay.style.color = "black";
    }
}

function animateCount() {
    countDisplay.classList.add("animate");
    setTimeout(() => {
        countDisplay.classList.remove("animate");
    }, 200);
}

increaseBtn.addEventListener("click", () => {
    if (count < 10) {
        count++;
        animateCount();
        updateDisplay();
    }
});

decreaseBtn.addEventListener("click", () => {
    if (count > -10) {
        count--;
        animateCount();
        updateDisplay();
    }
});

resetBtn.addEventListener("click", () => {
    count = 0;
    animateCount();
    updateDisplay();
});


updateDisplay();
