import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DRONE_NOTES,
  noteToFreq,
  PHOENICIAN_BASS,
  PHOENICIAN_MELODY,
} from "./phoenician-synth";

function assertClose(actual: number, expected: number, eps = 1e-3) {
  assert.ok(Math.abs(actual - expected) <= eps, `expected ${actual} ≈ ${expected}`);
}

describe("phoenician-synth", () => {
  it("noteToFreq computes exact equal-temperament frequencies", () => {
    assertClose(noteToFreq("A4"), 440, 1e-4);
    assertClose(noteToFreq("D4"), 293.6648);
    assertClose(noteToFreq("F#4"), 369.9944);
    assertClose(noteToFreq("Eb4"), 311.127);
    assertClose(noteToFreq("D#4"), noteToFreq("Eb4"), 1e-6);
    assertClose(noteToFreq("D2"), 73.4162);
  });

  it("noteToFreq rejects invalid notes", () => {
    assert.throws(() => noteToFreq("H4"));
    assert.throws(() => noteToFreq(""));
    assert.throws(() => noteToFreq("D"));
  });

  it("Phoenician score has matching loop length and valid audible frequencies", () => {
    assert.equal(PHOENICIAN_MELODY.length, 32);
    assert.equal(PHOENICIAN_BASS.length, PHOENICIAN_MELODY.length);

    for (const note of [...PHOENICIAN_MELODY, ...PHOENICIAN_BASS, ...DRONE_NOTES]) {
      if (!note) continue;
      const hz = noteToFreq(note);
      assert.ok(Number.isFinite(hz));
      assert.ok(hz >= 50 && hz <= 2000, `note ${note} out of range: ${hz}`);
    }
  });
});
