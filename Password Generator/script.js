'use strict';

// 1. Elements Selection
const passBox = document.querySelector("#passBox");
const lengthSlider = document.querySelector("#lengthSlider");
const lengthValue = document.querySelector("#lengthValue");
const genBtn = document.querySelector("#genBtn");
const copyIcon = document.querySelector("#copyIcon");

// Yahan humne saare checkboxes ko ek saath pakad liya
const allCheckboxes = document.querySelectorAll('input[type="checkbox"]');

// 2. Data Mapping (Professional Approach)
const characterSets = {
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lower: "abcdefghijklmnopqrstuvwxyz",
    number: "0123456789",
    symbol: "!@#$%^&*()_+-=[]{}|;:,.<>?"
};

// 3. Slider Update Logic
lengthSlider.addEventListener('input', () => {
    lengthValue.textContent = lengthSlider.value;
});

// 4. Core Logic: Password Generation
const generatePassword = () => {
    let pool = "";
    let password = "";

    // Loop through all checkboxes to build the character pool
    allCheckboxes.forEach(checkbox => {
        if (checkbox.checked) {
            // dataset.charType se 'upper', 'lower' etc. extract hoga
            const type = checkbox.dataset.charType;
            pool += characterSets[type];
        }
    });

    if (pool === "") return "Select an Option!";

    // Loop for generating random characters
    for (let i = 0; i < lengthSlider.value; i++) {
        const randomIndex = Math.floor(Math.random() * pool.length);
        password += pool[randomIndex];
    }

    return password;
};

// 5. Click Events
genBtn.addEventListener('click', () => {
    passBox.value = generatePassword();
});

// 6. Modern Clipboard API with UX Feedback
copyIcon.addEventListener('click', () => {
    const textToCopy = passBox.value;
    
    if (textToCopy && textToCopy !== "Select an Option!") {
        navigator.clipboard.writeText(textToCopy).then(() => {
            // Visual feedback
            copyIcon.innerText = "check";
            copyIcon.style.color = "#22c55e"; // Success green

            setTimeout(() => {
                copyIcon.innerText = "content_copy";
                copyIcon.style.color = "";
            }, 1500);
        });
    }
});