
let card = []


let sum = 0
console.log(sum)
let hasBlackJack = false
let isAlive = false
let message = ""

let bl = document.getElementById("bl")
console.log(bl)


let sumEL = document.getElementById("sum-el")
console.log(sumEL)

let cardEL = document.getElementById("card-el")
console.log(cardEL)
let player = {
    Chips: 145,
    Name: "kritika"
}

let plays = document.getElementById("plays")
console.log(plays)
plays.textContent = "per: " + player.Name + " $" + player.Chips

console.log(card)

function getRandomCard(){
    let randomNumber = Math.floor( Math.random() * 13 ) + 1
    if (randomNumber > 10 ){
      return 10
    }else if (randomNumber === 1 ){
      return 11
    }else {
      return randomNumber
    }

}


function start() {
  isAlive = true
  let firstCard = getRandomCard()
  let secondCard = getRandomCard()
  card = [firstCard, secondCard]
  sum = firstCard + secondCard
  renderGame()
}
function renderGame() {
  cardEL.textContent = "card: "
  for (let i = 0; i < card.length; i++){
    cardEL.textContent +=  card[i] + " "
  }

  sumEL.textContent = "sum:"  + sum
if (sum < 21){
  message ="do you want to draw a new card?"
} else if (sum === 21){
  message = "woh! you've got blackjack!"
  hasBlackJack = true
} else   {
  message ="you're out of the game!"
  isAlive = false

}
bl.textContent = message
}

function cards () {
  if ( isAlive === true && hasBlackJack === false){
    return newcard

   let newcard = getRandomCard()
   sum += newcard

   card.push(newcard)
   console.log(card)

    renderGame()
}
}





