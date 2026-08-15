
// a variable to store all the plus buttons
const plusButtons = document.querySelectorAll('.fa-plus-circle');

// the function goes through each button one at a time using the forEach
plusButtons.forEach(function(button) {

    // while handling each button we add an event listener
    // the function here is responsible for what happens when the button is clicked
    // click is the name of the event
    button.addEventListener ('click', function() {

        // find the specific button's product card
         const card = button.closest('.card');

        //  find quantity inside that card
         const quantity = card.querySelector('.quantity');

        //  textContent gives us text(string)
        // Number(quality.textContent)converts the text into a number
         quantity.textContent = Number(quantity.textContent) + 1;

        //  call for the function to update the total
         updateTotal();


    });
});



// All three minus buttons
const minusButtons = document.querySelectorAll('.fa-minus-circle');

// loop through each of them
minusButtons.forEach(function(button) {

    // give each button a click listener
    button.addEventListener('click', function(){

        // find the correct card
        const card = button.closest('.card');

        // find quantity inside that card
        const quantity = card.querySelector('.quantity');

        // don't let the count go below 0
        if(Number(quantity.textContent) > 0){

            //  textContent gives us text(string)
            // Number(quantity.textContent)converts the text into a number
            quantity.textContent = Number(quantity.textContent) - 1;

            //  call for the function to update the total
             updateTotal();

        };
    });
});

// find all three delete buttons and store them
const deleteButtons = document.querySelectorAll('.fa-trash-alt');

// loop through each of them
deleteButtons.forEach(function(button){

     // give each button a click listener
    button.addEventListener('click', function(){

        // find the correct card
        const card = button.closest('.card');

        // remove that card
         card.remove();

         //  call for the function to update the total
         updateTotal();
    });
});


// find all three heart buttons and store them
const heartButtons = document.querySelectorAll('.fa-heart');

// handle each button separately
heartButtons.forEach(function(button){

    // give each button a click listener
    button.addEventListener('click', function(){

        // switches the heart button between red and its normal color
        button.classList.toggle('liked');
    });
});


function updateTotal(){

    // All three product cards
    const cards = document.querySelectorAll('.card');

    // keeps track of total
    let total = 0;

    cards.forEach(function(card){
    
        // Find this product's price, get its text, and convert the numeric part into a number
        const priceElement =  card.querySelector('.unit-price');
        const price = parseFloat(
           priceElement.textContent
        );

    
        // Find this product's quantity, get its text, and convert the numeric part into a number
        const quantityElement = card.querySelector('.quantity');
        const quantity = Number(quantityElement.textContent);


        // Take whatever total I currently have and add this product's price × quantity
        total += price * quantity;
    });

    const totalCost = document.querySelector('.total');
    totalCost.textContent = total + '$';
};

// this means The page just started, so calculate the initial total now
updateTotal();