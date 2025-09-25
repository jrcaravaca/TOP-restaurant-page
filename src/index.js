import "./styles.css"; 
import { home } from "./components/home";
import { menu } from "./components/menu";
import { about } from "./components/about";

const container = document.getElementById('content')

home(container); 

const buttons = document.querySelectorAll('button')
const buttonHome = buttons[0]; 
buttonHome.addEventListener('click', () => {
    home(container); 
})
const buttonMenu = buttons[1]; 
buttonMenu.addEventListener('click', () => {
    menu(container)
})

const buttonAbout = buttons[2]; 
buttonAbout.addEventListener('click', () => {
    about(container)
})