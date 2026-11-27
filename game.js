import { Card, SUITS } from "./Card.js"

const matchCountDisplay = document.querySelector('.match-count-display');
const playArea = document.querySelector('.play-area');
const cardContainer = document.querySelector(".card-container");
const gameOverScreen = document.querySelector('.game-over-screen');
const replayButton = gameOverScreen.querySelector('button');

playArea.removeChild(gameOverScreen);

const cards = [];

let numberOfCards = 16;

const selectedCards = [];
const matchedCards = [];

function createCards(amount) {
    for (let i = 0; i < amount/2; i++) {
        for (let j = 0; j < 2; j++) {
            addCard(SUITS[i%4]);
        }
    }
}

function drawCardGrid() {
    removeAllCards();
    for (let card of cards) {
        cardContainer.appendChild(card.cardButton);
    }
}

function removeAllCards() {
    while (cardContainer.firstChild) {
        cardContainer.removeChild(cardContainer.firstChild);
    }
}

function addCard(suit) {
    const newCard = new Card(suit);
    cards.push(newCard);

    newCard.cardButton.addEventListener("click", () => handleCardClick(newCard));
}

function handleCardClick(card) {
    card.flip();
    addToSelectedPile(card);
    if (selectedCards.length == 2) {
        toggleSelectableCards();
        checkSelectedCards();
    }
}

function checkSelectedCards() {
    setTimeout(() => {
        (selectedCards[0].suit == selectedCards[1].suit) ?
            addCardsToMatchedPile() : flipCards(selectedCards);
        clearSelectedCards();
        toggleSelectableCards();
    }, 1000);
}

function flipCards(cardArray) {
    for (let card of cardArray) {
        card.flip();
    }
}

function toggleSelectableCards() {
    for (let card of cards) {
        if (selectedCards.includes(card) || matchedCards.includes(card)) {
            continue;
        }
        toggleCard(card);
    }
}

function toggleCard(card) {
    card.cardButton.disabled = !card.cardButton.disabled;
}

function addCardsToMatchedPile() {
    for (let card of selectedCards) {
        matchedCards.push(card);
        card.cardButton.classList.remove('selected');
        card.cardButton.classList.add('matched');
    }
    updateMatchCountDisplay();
    checkGameOver();
}

function checkGameOver() {
    if (matchedCards.length == cards.length) {
        playArea.appendChild(gameOverScreen);
    }
}

function clearSelectedCards() {
    for (let card of selectedCards) {
        card.cardButton.classList.remove('selected');
    }
    selectedCards.length = 0;
}

function clearMatchedCards() {
    for (let card of matchedCards) {
        card.cardButton.classList.remove('matched');
    }
    matchedCards.length = 0;
}

function addToSelectedPile(card) {
    selectedCards.push(card);
    card.cardButton.classList.add('selected');
    toggleCard(card);
}

function updateMatchCountDisplay() {
    matchCountDisplay.textContent = `Matches: ${matchedCards.length/2}`;
}

function resetGame() {
    clearSelectedCards();
    clearMatchedCards();
    flipCards(cards);
    toggleSelectableCards();
    updateMatchCountDisplay();
    playArea.removeChild(gameOverScreen);
}

replayButton.addEventListener("click", () => resetGame());

createCards(numberOfCards);
drawCardGrid();