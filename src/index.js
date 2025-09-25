import "./styles.css"; 
import { home } from "./components/home";
import { menu } from "./components/menu";

const container = document.getElementById('content')

about(container); 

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