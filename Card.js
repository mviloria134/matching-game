const BACK_IMAGE_PATH = ".\\img\\cards\\back.png";
const CARD_HEIGHT = 200;
const CARD_WIDTH = 75;

export const SUITS = ["club", "diamond", "heart", "spade"];

export class Card {
    #width = CARD_WIDTH;
    #height = CARD_HEIGHT;
    #image = new Image(CARD_WIDTH, CARD_HEIGHT);
    #backImagePath = BACK_IMAGE_PATH;
    #frontImagePath;
    #suit;
    #frontImage;
    #cardButton;

    constructor(suit) {
        this.#suit = suit;
        this.#frontImagePath = `.\\img\\cards\\${this.suit}.png`;
        this.isRevealed = false;
        this.#image.src = this.currentImagePath;

        this.#initializeCardDiv();        
    }

    get height() {
        return this.#height;
    }

    get width() {
        return this.#width;
    }

    get suit() {
        return this.#suit;
    }

    get backImage() {
        return this.image;
    }

    get frontImage() {
        return this.#frontImage;
    }

    get currentImagePath() {
        return this.isRevealed ? this.#frontImagePath : this.#backImagePath;
    }

    get cardButton() {
        return this.#cardButton;
    }

    get image() {
        return this.#image;
    }

    #initializeCardDiv() {
        this.#cardButton = document.createElement('button');
        this.#cardButton.classList.add('card');
        this.#cardButton.style.height = this.#height;
        this.#cardButton.style.width = this.#width;
        this.#cardButton.appendChild(this.image);
    }

    flip() {
        this.isRevealed = !this.isRevealed;
        this.#image.src = this.currentImagePath;

        return this.#suit;
    }
}