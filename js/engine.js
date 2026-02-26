import { gameState, applyEffects } from "./state.js";
import { story } from "./story.js";

const textElement = document.getElementById("text");
const choicesElement = document.getElementById("choices");
const nextButton = document.getElementById("next-button");

function getSceneById(id) {
    return story.find(scene => scene.id === id);
}

export function loadScene() {
    const scene = getSceneById(gameState.currentScene);

    if (!scene) return;

    // Render texto dinámico
    if (typeof scene.text === "function") {
        textElement.textContent = scene.text(gameState);
    } else {
        textElement.textContent = scene.text;
    }

    choicesElement.innerHTML = "";

    if (scene.choices) {
        nextButton.style.display = "none";

        scene.choices.forEach(choice => {

            if (choice.condition && !choice.condition(gameState)) {
                return;
            }

            const button = document.createElement("button");
            button.textContent = choice.text;

            button.onclick = () => {
                applyEffects(choice.effects);
                gameState.currentScene = choice.next;
                loadScene();
            };

            choicesElement.appendChild(button);
        });

    } else {
        nextButton.style.display = "block";

        nextButton.onclick = () => {
            if (scene.next === "endingCheck") {
                checkEnding();
            } else {
                gameState.currentScene = scene.next;
                loadScene();
            }
        };
    }
}

function checkEnding() {
    if (gameState.stats.obsesion >= 3) {
        textElement.textContent = "Te pierdes en el caso...";
    } else {
        textElement.textContent = "Nada parece tener sentido.";
    }

    choicesElement.innerHTML = "";
    nextButton.style.display = "none";
}