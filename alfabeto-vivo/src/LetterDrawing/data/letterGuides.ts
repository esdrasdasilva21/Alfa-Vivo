
import type { LetterGuide } from "../types/drawing.types";

export const letterGuides: Record<string, LetterGuide> = {
  A: {
    letter: "A",
    uppercase: "A",
    lowercase: "a",
    instruction:
      "Vamos desenhar a letra A! Começa no topo, desce e depois completa o outro lado.",
    paths: [
      {
        name: "Traço esquerdo",
        type: "line",
        start: [450, 65],
        end: [280, 390],
      },
      {
        name: "Traço direito",
        type: "line",
        start: [450, 65],
        end: [620, 390],
      },
      {
        name: "Traço do meio",
        type: "line",
        start: [355, 245],
        end: [545, 245],
      },
    ],
  },

  B: {
    letter: "B",
    uppercase: "B",
    lowercase: "b",
    instruction:
      "Vamos desenhar a letra B! Começa no topo, desce e completa as duas curvas.",
    paths: [
      {
        name: "Traço vertical",
        type: "line",
        start: [300, 65],
        end: [300, 390],
      },
      {
        name: "Curva superior",
        type: "quadratic",
        start: [300, 65],
        controlPoint: [650, 65],
        end: [300, 225],
      },
      {
        name: "Curva inferior",
        type: "quadratic",
        start: [300, 225],
        controlPoint: [690, 225],
        end: [300, 390],
      },
    ],
  },

  C: {
    letter: "C",
    uppercase: "C",
    lowercase: "c",
    instruction:
      "Vamos desenhar a letra C! Segue a curva desde a parte superior até à parte inferior.",
    paths: [
      {
        name: "Curva principal",
        type: "cubic",
        start: [620, 105],
        controlPoint: [350, 10],
        controlPoint2: [230, 160],
        end: [300, 300],
      },
      {
        name: "Continuação da curva",
        type: "cubic",
        start: [300, 300],
        controlPoint: [350, 425],
        controlPoint2: [520, 430],
        end: [620, 350],
      },
    ],
  },

  D: {
    letter: "D",
    uppercase: "D",
    lowercase: "d",
    instruction:
      "Vamos desenhar a letra D! Começa pelo traço vertical e depois acompanha a curva.",
    paths: [
      {
        name: "Traço vertical",
        type: "line",
        start: [300, 65],
        end: [300, 390],
      },
      {
        name: "Curva principal",
        type: "cubic",
        start: [300, 65],
        controlPoint: [720, 65],
        controlPoint2: [720, 390],
        end: [300, 390],
      },
    ],
  },

  E: {
    letter: "E",
    uppercase: "E",
    lowercase: "e",
    instruction:
      "Vamos desenhar a letra E! Começa pelo traço vertical e depois desenha os três traços horizontais.",
    paths: [
      {
        name: "Traço vertical",
        type: "line",
        start: [300, 65],
        end: [300, 390],
      },
      {
        name: "Traço superior",
        type: "line",
        start: [300, 65],
        end: [620, 65],
      },
      {
        name: "Traço do meio",
        type: "line",
        start: [300, 225],
        end: [550, 225],
      },
      {
        name: "Traço inferior",
        type: "line",
        start: [300, 390],
        end: [620, 390],
      },
    ],
  },

  F: {
    letter: "F",
    uppercase: "F",
    lowercase: "f",
    instruction:
      "Vamos desenhar a letra F! Começa pelo traço vertical e completa os dois traços horizontais.",
    paths: [
      {
        name: "Traço vertical",
        type: "line",
        start: [300, 65],
        end: [300, 390],
      },
      {
        name: "Traço superior",
        type: "line",
        start: [300, 65],
        end: [620, 65],
      },
      {
        name: "Traço do meio",
        type: "line",
        start: [300, 225],
        end: [550, 225],
      },
    ],
  },
};
