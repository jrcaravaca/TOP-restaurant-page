export function menu(container) {
    container.textContent = ""; 

    const menuContainer = document.createElement('div');  
    menuContainer.classList.add('menu-container')
    const menuTitle = document.createElement('h2'); 
    menuTitle.classList.add('menu-title')
    const menuCoffee = document.createElement('div'); 
    const menuPastry = document.createElement('div'); 
    
    menuTitle.textContent = 'Our Menu'

    const coffeeBlends = [
    ['Elegance Espresso', 3.50],
    ['Velvet Mocha', 4.25],
    ['Caramel Macchiato', 4.00],
    ['Hazelnut Latte', 4.50],
    ['Vanilla Cappuccino', 3.80],
    ['Irish Coffee', 5.00],
    ['Coconut Flat White', 4.10],
    ['Classic Americano', 2.90]
];    

    const pastries = [
    ['Butter Croissant', 1.80],
    ['Homemade Cheesecake', 3.50],
    ['Chocolate Brownie', 2.90],
    ['Oatmeal & Honey Cookie', 1.50],
    ['Carrot Cake', 3.20],
    ['Lemon Muffin', 1.70],
    ['Almond Tart', 2.80],
    ['Cinnamon Roll', 2.40]
    ];

    function addItemsToMenu(array, container) {
        for (let i = 0; i < array.length; i++) {
            const menuItem = document.createElement('p'); 
            menuItem.textContent = `${array[i][0]}       ${array[i][1]}€`
            container.appendChild(menuItem)
        }
    }

    addItemsToMenu(coffeeBlends, menuCoffee); 
    addItemsToMenu(pastries, menuPastry); 


    

    container.appendChild(menuTitle)
    menuContainer.appendChild(menuCoffee)
    menuContainer.appendChild(menuPastry)
    container.appendChild(menuTitle)
    container.appendChild(menuContainer)
}
