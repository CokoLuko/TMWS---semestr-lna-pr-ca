const hambac = document.getElementById("hambac");
const nav = document.querySelector("header nav");
const button = document.querySelector("header a.button");

hambac.addEventListener("click", () => {
    nav.classList.toggle("show");
});