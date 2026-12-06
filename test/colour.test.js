import { test } from "node:test";
import assert from "node:assert/strict";
import { sheetColour } from "../module/scripts/colour.js";

const token = (flags, css = "#ff0000") => ({ flags, ring: { colors: { ring: { css } } } });

test("an assigned token's ring colour colours its sheet", () => {
    assert.equal(sheetColour({ token: token({ world: { assignedColour: 0 } }) }), "#ff0000");
});

test("index 0 counts as assigned", () => {
    assert.equal(sheetColour({ token: token({ world: { assignedColour: 0 } }, "#0000ff") }), "#0000ff");
});

test("a token the macro hasn't coloured leaves the sheet alone", () => {
    assert.equal(sheetColour({ token: token({}) }), null);
});

test("a linked actor's sheet has no token and no colour", () => {
    assert.equal(sheetColour({ token: null }), null);
});
