let min = 5,
  max = 15,
  chance = 3;

let success = getRandomNumber();

function getRandomNumber() {
  return Math.floor(Math.random() * (max - min) + min);
}

console.log(success);

let maxElement = document.querySelector(".max");
let minElement = document.querySelector(".min");
let userInput = document.querySelector("#userinput");

let form = document.querySelector("#form");

let guessBtn = document.querySelector(".btns .guess-btn");

let messagediv = document.querySelector(".message");

// console.log(userInput.value);//

minElement.innerHTML = min;
maxElement.innerHTML = max;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (guessBtn.value == "Play again") {
    location.reload();
  } else {
    if (userInput.value == success) {
      message("Woohoo! That’s the correct number! 🥳", "green");
      userInput.value = "";
      userInput.disabled = true;
      guessBtn.value = "Play again";
    } else {
      message(
        `Sorry you did'nt get it you have ${chance} chance${
          chance > 1 ? "s" : ""
        }
                
            `,
        "red"
      );
      chance--;
      userInput.value = "";

      if (chance <= 0) {
        message(`Sorry the Game is Over  \n the success  number was ${success}`, "red");
        guessBtn.value = "Play again";
        userInput.disabled = true;
      }
    }
  }
});

function message(mess, color) {
  messagediv.innerHTML = mess;
  messagediv.style.color = "white";
  messagediv.style.fontSize = "1.4em";
  messagediv.style.textAlign = " center";
  userInput.style.borderColor = color;
}
