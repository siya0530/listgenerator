const recipes = {
    "Ricotta Pasta": {
        "butter (tbsp)": 2,
        "onions": 1,
        "garlic cloves": 2,
        "chilli oil (tbsp)": 1,
        "tomato paste (tbsp)": 1,
        "tomato sauce (cans)": 0.5,
        "pasta (cups)": 2,
        "broth (cups)": 2,
        "ricotta (tbsp)": 4,
        "cream (cups)": 0.25
    },

    "Miso Salmon": {
        "salmon (filets)": 3,
        "miso paste (tbsp)": 3,
        "soy sauce (tbsp)": 2,
        "brown sugar (tbsp)": 2,
        "vinegar (tbsp)": 1,
        "sesame oil (tsp)": 1
    },

    "Hot Honey Paneer": {
        "paneer (blocks)": 1,
        "honey (tbsp)": 6,
        "chilli oil (tbsp)": 3,
        "sriracha (tsp)": 1
    },

    "Garlic Steak Bites": {
        "steaks": 1,
        "butter (tbsp)": 2,
        "garlic cloves": 2
    },

    "Gochujang Pasta": {
        "garlic cloves": 2,
        "onions": 1,
        "mushrooms (cups)": 2,
        "butter (tbsp)": 2,
        "gochujang paste (tbsp)": 3,
        "cream (cups)": 1,
        "pasta (cups)": 2
    },

    "Cooker Chicken": {
        "chicken (grams)": 250,
        "onions": 2,
        "tomatoes": 1,
        "ginger-garlic paste (tsp)": 2,
        "yogurt (tbsp)": 1 
    },

    "Chilli": {
        "beef (lb)": 1,
        "onions": 1,
        "garlic cloves": 2,
        "tomato paste (tbsp)": 2,
        "broth (cups)": 3,
        "butter (tbsp)": 2,
        "black beans (cans)": 1,
        "shredded cheese (cups)": 1,
        "tortilla chips (bags)": 0.5,
        "sour cream (cups)": 0.5
    },

    "Nachos": {
        "chipotle peppers in adobo (cans)": 1,
        "black beans (cans)": 1,
        "onions": 1/2,
        "red peppers": 1/2,
        "tortilla chips (bags)": 1/5,
        "shredded cheese (cups)": 3,
        "salsa (cans)": 1,
        "avocados": 1,
        "tomatoes": 1/2,
        "sour cream (cups)": 0.5
    },

    "Shakshuka": {
        "eggs": 2,
        "tomato sauce (cans)": 0.5,
        "onions": 0.5,
        "garlic cloves": 2,
        "shredded cheese (cups)": 1,
        "bread slices": 1
    },

    "Beef Shawarma Roll": {
        "beef (lb)": 1,
        "pitas": 5,
        "red onions": 1,
        "tomatoes": 1,
        "garlic cloves": 4,
        "onions": 1
    },

    "Lebanese Chicken and Potatoes": {
        "chicken thighs": 8,
        "lemons": 1,
        "potatoes": 2,
        "chicken broth (cups)": 2
    },

    "Shrimp Noodle Soup": {
        "shrimp (pieces)": 13,
        "vinegar (tbsp)": 2,
        "soy sauce (tbsp)": 3,
        "chicken broth (cups)": 4,
        "mushrooms (cups)": 2,
        "cornstarch (tbsp)": 2,
        "rice noodles (grams)": 150
    }

};

// list

function makeGroceryList(selectedRecipes) {

    const groceryList = {};

    for (const recipe of selectedRecipes) {

        const ingredients = recipes[recipe];

        for (const [ingredient, quantity] of
            Object.entries(ingredients)) {

            groceryList[ingredient] =
                (groceryList[ingredient] || 0) + quantity;
        }
    }

    return groceryList;
}


// html elements

const recipeList = document.getElementById("recipe-list");
const generateButton = document.getElementById("generate-list");
const clearButton = document.getElementById("clear-list");
const groceryResults = document.getElementById("grocery-results");


// checkboxes

Object.keys(recipes).forEach(recipe => {

    const label = document.createElement("label");
    label.classList.add("recipe-option");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = recipe;
    checkbox.name = "recipes";

    const recipeName = document.createElement("span");
    recipeName.textContent = recipe;

    label.appendChild(checkbox);
    label.appendChild(recipeName);

    recipeList.appendChild(label);

});

function cleanIngredientName(ingredient) {

    const match = ingredient.match(/^(.*?)\s*\((.*?)\)$/);

    if (match) {
        return `${match[2]} ${match[1]}`;
    }

    return ingredient;
}

// generate list

generateButton.addEventListener("click", function () {

    // Get all selected recipes

    const selectedRecipes = Array.from(
        recipeList.querySelectorAll("input:checked")
    ).map(checkbox => checkbox.value);


    // Clear previous results

    groceryResults.innerHTML = "";


    // Check if any recipes were selected

    if (selectedRecipes.length === 0) {

        const message = document.createElement("p");
        message.textContent = "No recipes selected.";
        message.classList.add("error-message");

        groceryResults.appendChild(message);

        return;
    }


    // Generate combined grocery list

    const groceryList = makeGroceryList(selectedRecipes);
    

    // Create grocery list

    const list = document.createElement("ul");
    list.classList.add("grocery-list");


    for (const [ingredient, quantity] of
        Object.entries(groceryList)) {

        const item = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        const ingredientName = document.createElement("span");
        ingredientName.textContent =
            `${quantity} ${cleanIngredientName(ingredient)}`;

        checkbox.addEventListener("change", function () {
            item.classList.toggle("checked", checkbox.checked);
        });

        item.appendChild(checkbox);
        item.appendChild(ingredientName);

        list.appendChild(item);
    }


    groceryResults.appendChild(list);

});


// clear

clearButton.addEventListener("click", function () {

    // Uncheck all recipes

    recipeList.querySelectorAll("input").forEach(checkbox => {
        checkbox.checked = false;
    });

    // Clear grocery list display

    groceryResults.innerHTML = "";

    const message = document.createElement("p");
    message.textContent = "Your grocery list will appear here.";
    message.classList.add("placeholder");

    groceryResults.appendChild(message);

});
