export const story = [
    {
        id: "intro",
        text: "La lluvia golpea la ventana de mi oficina.",
        next: "door_knock"
    },
    {
        id: "door_knock",
        text: "Un golpe en la puerta interrumpe mis pensamientos.",
        next: "client_arrives"
    },
    {
        id: "client_arrives",
        text: "Una mujer entra. Dice que su hermano ha desaparecido.",
        choices: [
            {
                text: "Aceptar el caso",
                effects: { obsesion: 1 },
                next: "doubt"
            },
            {
                text: "Hacer preguntas",
                effects: { claridad: 1 },
                next: "doubt"
            }
        ]
    },
    {
        id: "doubt",
        text: (state) => {
            if (state.stats.paranoia >= 2) {
                return "Su mirada parece calculada.";
            }
            return "Algo no me convence...";
        },
        next: "endingCheck"
    }
];