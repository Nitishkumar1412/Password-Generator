var passwordDisplay = document.getElementById('password-display');
var lengthSlider = document.getElementById('length-slider');
var lengthValue = document.getElementById('length-value');
var uppercaseEl = document.getElementById('uppercase');
var lowercaseEl = document.getElementById('lowercase');
var numbersEl = document.getElementById('numbers');
var symbolsEl = document.getElementById('symbols');
var generateBtn = document.getElementById('generate-btn');
var copyBtn = document.getElementById('copy-btn');
var strengthText = document.getElementById('strength-text');
var strengthBar = document.getElementById('strength-bar');

var upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var lowerChars = "abcdefghijklmnopqrstuvwxyz";
var numberChars = "0123456789";
var symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

lengthSlider.addEventListener('input', function () {
    lengthValue.innerText = lengthSlider.value;
});

function generatePassword() {
    var length = lengthSlider.value;
    var characters = "";
    var password = "";

    if (uppercaseEl.checked) characters += upperChars;
    if (lowercaseEl.checked) characters += lowerChars;
    if (numbersEl.checked) characters += numberChars;
    if (symbolsEl.checked) characters += symbolChars;

    if (characters === "") {
        alert("Please select at least one option!");
        return;
    }

    for (var i = 0; i < length; i++) {
        var randomIndex = Math.floor(Math.random() * characters.length);
        password += characters.charAt(randomIndex);
    }

    passwordDisplay.value = password;
    updateStrength(password);
}

function updateStrength(password) {
    var strength = 0;
    if (password.length > 8) strength++;
    if (password.length > 15) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 2) {
        strengthText.innerText = "Weak";
        strengthText.style.color = "#e74c3c";
        strengthBar.style.width = "33%";
        strengthBar.style.background = "#e74c3c";
    } else if (strength <= 4) {
        strengthText.innerText = "Medium";
        strengthText.style.color = "#f1c40f";
        strengthBar.style.width = "66%";
        strengthBar.style.background = "#f1c40f";
    } else {
        strengthText.innerText = "Strong";
        strengthText.style.color = "#2ecc71";
        strengthBar.style.width = "100%";
        strengthBar.style.background = "#2ecc71";
    }
}

copyBtn.addEventListener('click', function () {
    if (passwordDisplay.value === "") return;

    navigator.clipboard.writeText(passwordDisplay.value);

    var originalText = copyBtn.innerText;
    copyBtn.innerText = "Copied!";
    copyBtn.style.backgroundColor = "#27ae60";

    setTimeout(function () {
        copyBtn.innerText = originalText;
        copyBtn.style.backgroundColor = "#4a90e2";
    }, 2000);
});

generateBtn.addEventListener('click', generatePassword);

generatePassword();
