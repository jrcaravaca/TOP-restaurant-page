export function about(container) {
    container.textContent = ""; 

    const aboutContainer = document.createElement('div')
    aboutContainer.classList.add('about-container')
    const aboutImgAndTitle = document.createElement('div')
    const aboutTitle = document.createElement('h2'); 
    aboutTitle.textContent = 'Our Story'
    const aboutImg = document.createElement('img')
    aboutImg.setAttribute('src', "/img/about-pic-primary.jpg")
    const storyContainer = document.createElement('div')
    storyContainer.classList.add('story-container')

    const story = [
        "In a small corner of the city, our dream came to life: a cozy artisan café built with love and dedication. From the very beginning, we believed coffee could be more than just a drink—it could be a moment of connection, warmth, and joy.", 
        "We carefully source our specialty beans from passionate farmers, roasting each batch with patience and respect for the craft. Every cup tells a story, from the hands that grew it to the smile that serves it.",
        "To complement our coffee, we prepare handmade pastries every morning, baked with traditional recipes and natural ingredients. The aroma of fresh bread, cinnamon, and chocolate fills the air, inviting everyone who walks through our doors to feel at home.",
        "What started as a small dream has become a place for friends, neighbors, and travelers to gather. Here, every detail is guided by the same passion that inspired us from the beginning—because for us, coffee is not just what we serve, it’s who we are."
    ]

    for (let i = 0; i < story.length; i++) {
        const p = document.createElement('p'); 
        p.textContent = `${story[i]}`
        storyContainer.appendChild(p)
    }

    
    aboutImgAndTitle.appendChild(aboutTitle)
    aboutImgAndTitle.appendChild(aboutImg)
    aboutContainer.appendChild(aboutImgAndTitle)
    aboutContainer.appendChild(storyContainer)
    container.appendChild(aboutContainer); 
}