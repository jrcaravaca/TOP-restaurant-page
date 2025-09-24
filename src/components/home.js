export function home(container) {
    container.textContent = ""; 

    const titleContainer = document.createElement('div'); 
    titleContainer.classList.add('title-container'); 

    const subtitle = document.createElement('h3')
    subtitle.textContent = 'Welcome to'

    const title = document.createElement('h1'); 
    title.textContent = "Craft Coffee"
    const homeImg = document.createElement('img')
    homeImg.setAttribute("src", "/img/intro-pic-secondary.jpg")
    const homeText = document.createElement('p')
    homeText.textContent = 'Savor moments of bliss with every sip, as our expertly crafted coffees and delectable pastries embrace your senses.'

    titleContainer.appendChild(subtitle)
    titleContainer.appendChild(title)
    titleContainer.appendChild(homeImg)
    titleContainer.appendChild(homeText)

    container.appendChild(titleContainer)
}


