export const gameState = {
    stats: {
        claridad: 5,
        paranoia: 0,
        obsesion: 0
    },
    flags: {},
    currentScene: "intro"
};

export function applyEffects(effects) {
    if (!effects) return;

    for (let stat in effects) {
        gameState.stats[stat] += effects[stat];
    }
}