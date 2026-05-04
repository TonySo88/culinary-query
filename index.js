import  axios  from 'axios';

import './reset.css';
import './style.css';

const API_KEY = 'ebb7ab5f5d5c4b08b432c6ed7828c6fe'

async function getRecipe() {
    try {
        const resRecipes = await axios.get('https://api.spoonacular.com/recipes/complexSearch', {
            params: {// endpoint broken down below for readbility get added by axios
                apiKey: API_KEY,
                offset: 20,
                number: 10
            }
        })
        // console.log('resRecipes:', resRecipes.data.results)
        const baseData = resRecipes.data.results; // set var for data.results obj

        const idString = baseData.map(recipe => recipe.id).join(',');
        // map through baseData, through each ID, to join all IDs in a string, to use in resDetails
        // console.log('idString:', idString)

        // after receiving data from 1st axios call, use the idString created above to dynamically fetch specific data
        const resDetails = await axios.get('https://api.spoonacular.com/recipes/informationBulk', {
            params: {
                apiKey: API_KEY,
                ids: idString
             // ids: [715415, 716406, 644387, etv]
             // Spoonacular server listens for a key called 'ids' and performs a .split('') to separate value 'idString'
            }
        })
        // console.log('resDetails:', resDetails)
        const detailData = resDetails.data;
        const recipeContainer = document.querySelector('#recipe-container')

        // forEach through baseData, through each recipe
        baseData.forEach(recipe => {// recipe is each object within resRecipe.data.results
            const match = detailData.find(detailRecipe => detailRecipe.id === recipe.id);// detailRecipe is each obj in detailData

            if (match) {// if match is truthy
                recipe.ingredientList = match.extendedIngredients.map(ingredient => ingredient.name);
                // find recipe object, create new property key called ingredientsList, use result of map to store data 
                // baseData now Hydrated with recipe data from detailData
                // console.log('recipe.ingredientList:', recipe.ingredientList);
                const card = document.createElement('div');
                card.classList.add('card');

                const title = document.createElement('h3');
                title.textContent = recipe.title;
                card.appendChild(title);

                const mentorList = document.createElement('ul'); //container for ingredients

                // create each listItem to add to the DOM
                recipe.ingredientList.forEach(name => {
                const li = document.createElement('li');
                li.textContent = name;
                mentorList.appendChild(li);
            })

            card.appendChild(mentorList)
            recipeContainer.appendChild(card);
            }
        })
        
    } catch(err) {
        console.log('Error object:', err);
    } finally {
        console.log('Finally: the Rock has come back to Los Angeles!');
    }
}

getRecipe();

