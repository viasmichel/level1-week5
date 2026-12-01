// This is an incomplete starter. Run the finished page in a browser.
// Select the button and message paragraph by their IDs.
const button = document.querySelector("#messageButton");
const message = document.querySelector("#message");

//  Declare Boolean state matching the initial message in HTML.
let showWelcomeMessage = true

// Define a named function that accepts the Boolean and returns a message.
function getWorkshopMessage (showWelcome) {
if (showWelcome ===true){
{return "Welcome! We are pleased to have you join our agriculture innovation workshop.";}}
else { return "Thank you for your interest! Please prepare your questions about biological agriculture.";}}

// Add a click listener that changes the Boolean and updates textContent
button.addEventListener ("click",function (){
     
    //Switch the Boolean value
    showWelcomeMessage =!showWelcomeMessage;
    //Display the message returned by the function
    message.textContent = getWorkshopMessage (showWelcomeMessage);

});

// using the function's return value. A second activation must restore the first message.
