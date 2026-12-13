// Both strokes use the same 32 × 32 grid. The second path picks out the
// defining detail, such as a sail, the team lead or the buttons on a gamepad.
export const pictograms = {
  sail: {
    outline: "M3 22h26l-4 5H8z M16 4v18 M13 9 5 19h8",
    accent: "M16 4q8 4 11 14H16z",
  },
  layers: {
    outline: "m4 16 12 6 12-6 M4 22l12 6 12-6",
    accent: "m16 4 12 6-12 6-12-6z",
  },
  cloud: {
    outline: "M8 24a5.5 5.5 0 0 1-.7-11A9 9 0 0 1 25 12a6.2 6.2 0 0 1 0 12",
    accent: "M12 16h8q2 0 2 2v8q0 2-2 2h-8q-2 0-2-2v-8q0-2 2-2Z M10 20h12",
  },
  bulb: {
    outline: "M12 22c0-4-4-4-4-9a8 8 0 1 1 16 0c0 5-4 5-4 9z M13 25.5h6 M15 29h2",
    accent: "M16 22v-7m-3-3 3 3 3-3 M4.5 12h-2 M6.5 5.5 5 4 M27.5 12h2 M25.5 5.5 27 4",
  },
  team: {
    outline: "M10 10a3.5 3.5 0 1 0 0 6 M22 10a3.5 3.5 0 1 1 0 6 M8 20a5 5 0 0 0-5 5 M24 20a5 5 0 0 1 5 5",
    accent: "M20 9a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z M9 26v-2a7 7 0 0 1 14 0v2Z",
  },
  headset: {
    outline: "M7 10h18q4 0 4 4v7q0 3-3 3h-5l-3-3q-2-2-4 0l-3 3H6q-3 0-3-3v-7q0-4 4-4Z M6 10l2-4h16l2 4",
    accent: "M8 17v-2h6 M22 15h2",
  },
  augmented: {
    outline: "M4 10V4h6 M22 4h6v6 M28 22v6h-6 M10 28H4v-6",
    accent: "m16 8 7 4v8l-7 4-7-4v-8z M9 12l7 4 7-4 M16 16v8",
  },
  mixed: {
    outline: "M4 12 3 24l9 4 8-4 9 4-1-12 M12 20v8 M20 20v4",
    accent: "m16 3 6 4v7l-6 4-6-4V7z M10 7l6 4 6-4 M16 11v7",
  },
  sensor: {
    outline: "M10 15h12q2 0 2 2v9q0 2-2 2H10q-2 0-2-2v-9q0-2 2-2Z M12 24h3",
    accent: "M6 8a14 14 0 0 1 20 0 M10 11a9 9 0 0 1 12 0 M21 19h.1",
  },
  gamepad: {
    outline: "M10 8h12c4 0 5 3 6 8l1 6c.5 4-3 5-6 2l-3-3h-8l-3 3c-3 3-6.5 2-6-2l1-6c1-5 2-8 6-8Z",
    accent: "M8 15h6 M11 12v6 M20 16h.5 M23 13h.5",
  },
  brief: {
    outline: "M11 6H8q-2 0-2 2v18q0 2 2 2h16q2 0 2-2V8q0-2-2-2h-3 M11 4h10v5H11z",
    accent: "m11 18 3.5 3.5L21 15",
  },
  chain: {
    outline: "m10 17-3 3a5 5 0 0 0 7 7l5-5a5 5 0 0 0 0-7 M22 15l3-3a5 5 0 0 0-7-7l-5 5a5 5 0 0 0 0 7",
    accent: "m12 20 8-8",
  },
  atom: {
    outline: "M29 16a13 5 0 1 1-26 0 13 5 0 1 1 26 0Z M22.5 27.26a13 5 60 1 1-13-22.52 13 5 60 1 1 13 22.52Z M9.5 27.26a13 5 120 1 1 13-22.52 13 5 120 1 1-13 22.52Z",
    accent: "M17.5 16a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z",
  },
  graph: {
    outline: "m16 3 11 6.5v13L16 29 5 22.5v-13Z",
    accent: "M16 3 5 22.5h22Z",
  },
  next: {
    outline: "M20 28a12.5 12.5 0 1 1 6-4.5 M21 10v7",
    accent: "M11 22V10l14 18",
  },
  astro: {
    outline: "M5 21 11.5 4h9L27 21l-7-2-4-11-4 11Z",
    accent: "M10 23q6 3 12-1c0 4-5 4-5 8-2-4-7-3-7-7Z",
  },
  compass: {
    outline: "M28 16a12 12 0 1 1-24 0 12 12 0 1 1 24 0Z M16 4v2 M16 26v2 M4 16h2 M26 16h2",
    accent: "m22 10-4 8-8 4 4-8z M14 14l4 4",
  },
  growth: {
    outline: "M4 27h24 M7 22v-4 M15 22v-7 M23 22V11",
    accent: "m4 13 7-6 5 3 9-7 M19 3h6v5",
  },
  teaching: {
    outline: "M3 12 16 5l13 7-13 7Z M8 15v7q8 6 16 0v-7",
    accent: "M16 12 28 17v7",
  },
  code: {
    outline: "m10 9-7 7 7 7 M22 9l7 7-7 7",
    accent: "m19 5-6 22",
  },
};

export type PictogramName = keyof typeof pictograms;
