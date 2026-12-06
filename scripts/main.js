import { sheetColour } from "./colour.js";

Hooks.on("renderActorSheet", (sheet, html) => tint(sheet, html));
Hooks.on("renderActorSheetV2", (sheet, html) => tint(sheet, html));

function tint(sheet, html) {
    // ApplicationV1 sheets hand over jQuery; ApplicationV2 sheets an HTMLElement.
    const element = sheet.element?.[0] ?? sheet.element ?? html?.[0] ?? html;
    const colour = sheetColour(sheet.actor);
    element.classList.toggle("sheet-colours", colour !== null);
    if (colour) element.style.setProperty("--sheet-colour", colour);
    else element.style.removeProperty("--sheet-colour");
}
