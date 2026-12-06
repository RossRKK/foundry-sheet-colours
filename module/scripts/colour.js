// The sheet colour for an actor: its token's ring colour, once the Assign Colours macro has
// marked that token (flags.world.assignedColour). Linked actors have no colour of their own.
export function sheetColour(actor) {
    const token = actor?.token;
    if (token?.flags?.world?.assignedColour === undefined) return null;
    return token.ring?.colors?.ring?.css ?? null;
}
