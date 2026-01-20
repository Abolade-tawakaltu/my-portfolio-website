const menu = document.querySelector("#menu");
const links = document.querySelector(".links");

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    links.classList.toggle('active');
}