# Sheet Colours

Tints an unlinked token's character sheet in its token ring colour. Pairs with the
Assign Colours macro (in the starstruck repo's `foundry/macros/assign-colours.js`), which
gives each creature in a block its own ring colour and marks the token with
`flags.world.assignedColour`. Only marked tokens are tinted, so linked PCs and NPCs keep
their normal sheets.

Tests: `npm test`. Releases: push a `vX.Y.Z` tag; the workflow packages `module/` and
publishes the manifest Foundry installs from:
https://github.com/RossRKK/foundry-sheet-colours/releases/latest/download/module.json
