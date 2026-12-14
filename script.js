const card = document.getElementById("card");
const button = document.getElementById("button");

// where 1 is for on and any other number eg 0 is for off
const buttonValue = 0;

button.addEventListener("click", async () => {
  const state = buttonValue + 1;

  console.log("Click count", state);

  // button state logic
  const btnState = (state) => (state === 0 ? "swicth off" : "switch on");
    //  checking if odd or even 
  const checkEvenOdd = (state) => (state % 2 === 0 ? "Even" : "Odd");

  console.log(checkEvenOdd(state)); 

  switch (state % 2) {
    case 1:
      button.innerText = btnState;
      card.classList.toggle("dark-mode");
      break;
    default:
      break;
  }
});
