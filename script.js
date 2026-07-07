function revealLetter() {
    const letter = document.getElementById("secret-letter");
    const btn = document.getElementById("btn-text");
    letter.classList.toggle("hidden");

if (letter.classList.contains("hidden")) {
    btn.innerText ="click here";
} else {
    btn.innerText ="يا أجمل النساء و أجمل ما رأته عيناي";
    }
}