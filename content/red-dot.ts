// Red dot zeroing arithmetic, shared by the guide and the printable. No
// imports: scripts/printables.ts runs this file directly with Node.

/** 1 MOA is 1.047" at 100 yards. */
const INCHES_PER_MOA_100YD = 1.047;

export const zeroDistances = [10, 15, 25];

/** Inches one click moves the hit, at a distance in yards. */
export const inchesPerClick = (yards: number, moa = 1) => (INCHES_PER_MOA_100YD * moa * yards) / 100;

/** Whole clicks that move the hit 1 inch. */
export const clicksPerInch = (yards: number, moa = 1) => Math.round(1 / inchesPerClick(yards, moa));
