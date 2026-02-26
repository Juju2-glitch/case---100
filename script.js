let gameState={
    stats:{
        claridad:5,
        paranoia:0,
        obsesion:0
    },
    currentScene:0
}


const story = [
    {
        text: "La lluvia golpea la ventana de mi oficina.",
        next: 1
    },
    {
        text: "Un golpe en la puerta interrumpe mis pensamientos.",
        next: 2
    },
    {
        text: "Una mujer entra. Dice que su hermano ha desaparecido.",
        choices: [
            {
                text: "Aceptar el caso",
                effects: { obsesion: 1 },
                next: 3
            },
            {
                text: "Hacer preguntas",
                effects: { claridad: 1 },
                next: 3
            }
        ]
    },
    {
        text: "Algo no me convence...",
        next: "endingCheck"
    }
];


const textElement = document.getElementById("text");
const choicesElement = document.getElementById("choices");
const nextButton = document.getElementById("next-button");


const loadScene = ()=>{
    let scene = story[gameState.currentScene];

    textElement.textContent = scene.text;
    choicesElement.innerHTML = "";

    if (scene.choices) {
        nextButton.style.display = "none";

        scene.choices.forEach(choice => {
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

function applyEffects(effects) {
  if (!effects) return;

  for (let stat in effects) {
    gameState.stats[stat] += effects[stat];
  }
}


function checkEnding() {
  if (gameState.stats.obsesion >= 1) {
    textElement.textContent = "Te obsesionas con el caso... demasiado.";
  } else if (gameState.stats.claridad >= 6) {
    textElement.textContent = "Notas inconsistencias desde el principio.";
  } else {
    textElement.textContent = "Algo no está bien... pero no sabes qué.";
  }

  choicesElement.innerHTML = "";
  nextButton.style.display = "none";
}

loadScene();