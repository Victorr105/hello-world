const card = document.getElementById('card');
const button = document.getElementById('button');

// where 1 is for on and any other number eg 0 is for off

button.addEventListener('click', () => {
    const state = Number(button.value) + 1;

    console.log("Click count", state);

    switch (state % 2 ) {
        case 0:
            button.innerText="Switch Off"
            card.style.boxShadow = '1px 1px 200px rgb(255, 225, 134)';
            break;
        default:
            break;
    }
});

