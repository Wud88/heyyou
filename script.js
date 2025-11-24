const correctCode = "1947"; // change this if you want

const inputs = document.querySelectorAll(".digit");
const btn = document.getElementById("unlockBtn");
const msg = document.getElementById("message");

// Move to next box automatically
inputs.forEach((input, idx) => {

    input.addEventListener("input", () => {
        if (input.value.length === 1 && idx < inputs.length - 1) {
            inputs[idx + 1].focus();
        }
        
    });
    input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && input.value === "" && idx > 0) {
            inputs[idx - 1].focus();
        }
    });

});

// Unlock
btn.addEventListener("click", () => {
    let entered = "";
    inputs.forEach(i => entered += i.value);

    if (entered === correctCode) {
        window.location.href = "nicebabe.html";
    } else {
        msg.style.color = "#bf616a";
        msg.textContent = "Try Again :)";
    }
});
