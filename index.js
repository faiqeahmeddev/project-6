
    
    
    
    // var counter = document .getElementById( 'counter') 

    //  function updatecounter (){
    //     counter.textContent = count. toString();
    // }
    //  incrementBtn.addEventListner( 'click', function (){
    //     count++;
    //     updatecounter();
    //  } );
    //   decrementBtn.addEventListener('click', function () {
    //         if (count > 0) {
    //             count--;
    //             updateCounter();
    //         }
    //     });
    //     resetBtn.addEventListener('click', function () {
    //         count = 0;
    //         updateCounter();
    //     });
    var counter = document.getElementById('counter');
var incrementBtn = document.getElementById('increment');
var decrementBtn = document.getElementById('decrement');
var resetBtn = document.getElementById('reset');
// Initialize counter value
var count = 0;
// Update counter display
function updateCounter() {
    counter.textContent = count.toString();
}
// Increment button event listener
incrementBtn.addEventListener('click', function () {
    count++;
    updateCounter();
});
// Decrement button event listener
decrementBtn.addEventListener('click', function () {
    if (count > 0) {
        count--; // Only decrement if count is greater than 0
        updateCounter();
    }
});
// Reset button event listener
resetBtn.addEventListener('click', function () {
    count = 0;
    updateCounter();
});

// function checkNum(){
//     let num = document.getElementById("numberBox").value;

//     if(input === "" || Number(input) === 0){
//         alert("Enter a number greater than 0");
//         return;

//     }


//     if(num % 2 == 0){
//         document.getElementById("result").innerText = num + " is Even";
//     } else {
//         document.getElementById("result").innerText = num + " is Odd";
    // }
function checkNum(){
    let num = document.getElementById("numberBox").value;

    if(num === "" || Number(num) === 0){
        alert("Enter a number greater than 0");
        return;
    }

    num = Number(num);

    if(num % 2 === 0){
        document.getElementById("result").innerText = num + " is Even";
    } else {
        document.getElementById("result").innerText = num + " is Odd";
    }
    git 
        const pass = document.querySelector(".pass");
    const eye = document.getElementById("toggleEye");

   document.addEventListener("DOMContentLoaded", function() {
    const pass = document.querySelector(".pass");
    const eye = document.getElementById("toggleEye");

    eye.addEventListener("click", function() {
        if(pass.type === "password") {
            pass.type = "text";    // show password
            eye.innerText = "🙈";  // change icon
        } else {
            pass.type = "password"; // hide password
            eye.innerText = "👁";
        }
    });
});
    }





    

            



