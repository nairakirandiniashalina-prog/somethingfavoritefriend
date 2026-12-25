const button = document.querySelector("#openButton");
const surprise = document.querySelector("#surprise");

button.addEventListener("click", function() {
    surprise.style.display = "block";
    button.style.display = "none";
});