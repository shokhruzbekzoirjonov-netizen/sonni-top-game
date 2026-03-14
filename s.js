const randomNumber = Math.floor(Math.random() * 10 + 1)
let attempts = 0;

function checkNumber() {
  const userGuess = Number(document.getElementById("guestInput").value)
  const massage = document.getElementById("massages")
  if (userGuess > randomNumber) {
    massage.textContent = "kichik son yoizng!"
    } else if (userGuess < randomNumber) {
    massage.textContent = "katta son yoizng!"
  }
  else{
    massage.textContent = "tabriklaymiz, to'g'ri topdingiz!😍😍😍"
  }
}