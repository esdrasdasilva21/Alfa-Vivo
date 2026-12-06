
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

  G: {
    letter: "G",
    uppercase: "G",
    lowercase: "g",
    instruction:
      "Vamos desenhar a letra G! Segue a curva e depois completa o pequeno traço horizontal.",
    paths: [
      {
        name: "Curva principal",
        type: "cubic",
        start: [620, 110],
        controlPoint: [390, 10],
        controlPoint2: [240, 150],
        end: [300, 300],
      },
      {
        name: "Continuação da curva",
        type: "cubic",
        start: [300, 300],
        controlPoint: [350, 430],
        controlPoint2: [530, 420],
        end: [620, 320],
      },
      {
        name: "Traço horizontal",
        type: "line",
        start: [470, 260],
        end: [620, 260],
      },
      {
        name: "Traço vertical",
        type: "line",
        start: [620, 260],
        end: [620, 350],
      },
    ],
  },

  H: {
    letter: "H",
    uppercase: "H",
    lowercase: "h",
    instruction:
      "Vamos desenhar a letra H! Faz os dois traços verticais e liga-os com um traço horizontal.",
    paths: [
      {
        name: "Traço esquerdo",
        type: "line",
        start: [300, 65],
        end: [300, 390],
      },
      {
        name: "Traço direito",
        type: "line",
        start: [600, 65],
        end: [600, 390],
      },
      {
        name: "Traço do meio",
        type: "line",
        start: [300, 225],
        end: [600, 225],
      },
    ],
  },

  I: {
    letter: "I",
    uppercase: "I",
    lowercase: "i",
    instruction:
      "Vamos desenhar a letra I! Começa pelo traço superior, desce pelo meio e termina na base.",
    paths: [
      {
        name: "Traço superior",
        type: "line",
        start: [330, 65],
        end: [570, 65],
      },
      {
        name: "Traço vertical",
        type: "line",
        start: [450, 65],
        end: [450, 390],
      },
      {
        name: "Traço inferior",
        type: "line",
        start: [330, 390],
        end: [570, 390],
      },
    ],
  },

  J: {
    letter: "J",
    uppercase: "J",
    lowercase: "j",
    instruction:
      "Vamos desenhar a letra J! Começa pelo traço superior, desce e termina com a curva.",
    paths: [
      {
        name: "Traço superior",
        type: "line",
        start: [300, 65],
        end: [620, 65],
      },
      {
        name: "Traço vertical",
        type: "line",
        start: [620, 65],
        end: [620, 300],
      },
      {
        name: "Curva inferior",
        type: "cubic",
        start: [620, 300],
        controlPoint: [620, 430],
        controlPoint2: [400, 430],
        end: [300, 330],
      },
    ],
  },

  K: {
    letter: "K",
    uppercase: "K",
    lowercase: "k",
    instruction:
      "Vamos desenhar a letra K! Faz primeiro o traço vertical e depois as duas diagonais.",
    paths: [
      {
        name: "Traço vertical",
        type: "line",
        start: [300, 65],
        end: [300, 390],
      },
      {
        name: "Diagonal superior",
        type: "line",
        start: [300, 225],
        end: [620, 65],
      },
      {
        name: "Diagonal inferior",
        type: "line",
        start: [300, 225],
        end: [620, 390],
      },
    ],
  },

  L: {
    letter: "L",
    uppercase: "L",
    lowercase: "l",
    instruction:
      "Vamos desenhar a letra L! Começa no topo, desce e depois desenha o traço da base.",
    paths: [
      {
        name: "Traço vertical",
        type: "line",
        start: [320, 65],
        end: [320, 390],
      },
      {
        name: "Traço inferior",
        type: "line",
        start: [320, 390],
        end: [620, 390],
      },
    ],
  },
M: {
  letter: "M",
  uppercase: "M",
  lowercase: "m",
  instruction:
    "Vamos desenhar a letra M! Começa no topo, desce, sobe até ao centro e volta a descer.",
  paths: [
    {
      name: "Traço vertical esquerdo",
      type: "line",
      start: [300, 65],
      end: [300, 390],
    },
    {
      name: "Diagonal descendente",
      type: "line",
      start: [300, 65],
      end: [450, 230],
    },
    {
      name: "Diagonal ascendente",
      type: "line",
      start: [450, 230],
      end: [600, 65],
    },
    {
      name: "Traço vertical direito",
      type: "line",
      start: [600, 65],
      end: [600, 390],
    },
  ],
},
N: {
  letter: "N",
  uppercase: "N",
  lowercase: "n",
  instruction:
    "Vamos desenhar a letra N! Começa no topo, desce pelo lado esquerdo, sobe na diagonal e termina a descer pelo lado direito.",
  paths: [
    {
      name: "Traço vertical esquerdo",
      type: "line",
      start: [300, 65],
      end: [300, 390],
    },
    {
      name: "Diagonal",
      type: "line",
      start: [300, 390],
      end: [600, 65],
    },
    {
      name: "Traço vertical direito",
      type: "line",
      start: [600, 65],
      end: [600, 390],
    },
  ],
},
O: {
  letter: "O",
  uppercase: "O",
  lowercase: "o",
  instruction:
    "Vamos desenhar a letra O! Começa no topo, acompanha a curva pelo lado direito e depois completa o lado esquerdo.",
  paths: [
    {
      name: "Curva direita",
      type: "cubic",
      start: [450, 65],
      controlPoint: [650, 65],
      controlPoint2: [650, 390],
      end: [450, 390],
    },
    {
      name: "Curva esquerda",
      type: "cubic",
      start: [450, 390],
      controlPoint: [250, 390],
      controlPoint2: [250, 65],
      end: [450, 65],
    },
  ],
},
P: {
  letter: "P",
  uppercase: "P",
  lowercase: "p",
  instruction:
    "Vamos desenhar a letra P! Começa no topo, desce e depois desenha a curva superior.",
  paths: [
    {
      name: "Traço vertical",
      type: "line",
      start: [300, 65],
      end: [300, 390],
    },
    {
      name: "Curva superior",
      type: "cubic",
      start: [300, 65],
      controlPoint: [650, 65],
      controlPoint2: [650, 225],
      end: [300, 225],
    },
  ],
},
Q: {
  letter: "Q",
  uppercase: "Q",
  lowercase: "q",
  instruction:
    "Vamos desenhar a letra Q! Primeiro desenha a curva redonda e depois acrescenta a pequena diagonal.",
  paths: [
    {
      name: "Curva superior e direita",
      type: "cubic",
      start: [450, 65],
      controlPoint: [650, 65],
      controlPoint2: [650, 390],
      end: [450, 390],
    },
    {
      name: "Curva inferior e esquerda",
      type: "cubic",
      start: [450, 390],
      controlPoint: [250, 390],
      controlPoint2: [250, 65],
      end: [450, 65],
    },
    {
      name: "Traço diagonal",
      type: "line",
      start: [490, 300],
      end: [640, 420],
    },
  ],
},
R: {
  letter: "R",
  uppercase: "R",
  lowercase: "r",
  instruction:
    "Vamos desenhar a letra R! Começa pelo traço vertical, desenha a curva superior e termina com a diagonal.",
  paths: [
    {
      name: "Traço vertical",
      type: "line",
      start: [300, 65],
      end: [300, 390],
    },
    {
      name: "Curva superior",
      type: "cubic",
      start: [300, 65],
      controlPoint: [650, 65],
      controlPoint2: [650, 225],
      end: [300, 225],
    },
    {
      name: "Traço diagonal",
      type: "line",
      start: [430, 225],
      end: [640, 390],
    },
  ],
},
S: {
  letter: "S",
  uppercase: "S",
  lowercase: "s",
  instruction:
    "Vamos desenhar a letra S! Começa na parte superior e acompanha a curva até chegares à base.",
  paths: [
    {
      name: "Curva superior",
      type: "cubic",
      start: [620, 100],
      controlPoint: [450, 10],
      controlPoint2: [270, 80],
      end: [320, 200],
    },
    {
      name: "Curva inferior",
      type: "cubic",
      start: [320, 200],
      controlPoint: [370, 330],
      controlPoint2: [550, 450],
      end: [620, 350],
    },
  ],
},
T: {
  letter: "T",
  uppercase: "T",
  lowercase: "t",
  instruction:
    "Vamos desenhar a letra T! Primeiro desenha o traço superior e depois desce pelo centro.",
  paths: [
    {
      name: "Traço superior",
      type: "line",
      start: [280, 65],
      end: [620, 65],
    },
    {
      name: "Traço vertical",
      type: "line",
      start: [450, 65],
      end: [450, 390],
    },
  ],
},

U: {
  letter: "U",
  uppercase: "U",
  lowercase: "u",
  instruction:
    "Vamos desenhar a letra U! Começa no topo, desce pela esquerda, contorna a base e sobe pelo outro lado.",
  paths: [
    {
      name: "Curva inferior",
      type: "cubic",
      start: [300, 65],
      controlPoint: [300, 450],
      controlPoint2: [600, 450],
      end: [600, 65],
    },
  ],
},

V: {
  letter: "V",
  uppercase: "V",
  lowercase: "v",
  instruction:
    "Vamos desenhar a letra V! Começa no topo, desce até ao fundo e sobe pelo outro lado.",
  paths: [
    {
      name: "Diagonal esquerda",
      type: "line",
      start: [300, 65],
      end: [450, 390],
    },
    {
      name: "Diagonal direita",
      type: "line",
      start: [450, 390],
      end: [600, 65],
    },
  ],
},
W: {
  letter: "W",
  uppercase: "W",
  lowercase: "w",
  instruction:
    "Vamos desenhar a letra W! Começa no topo, desce, sobe até ao centro, volta a descer e termina a subir.",
  paths: [
    {
      name: "Diagonal descendente esquerda",
      type: "line",
      start: [280, 65],
      end: [365, 390],
    },
    {
      name: "Diagonal ascendente esquerda",
      type: "line",
      start: [365, 390],
      end: [450, 220],
    },
    {
      name: "Diagonal descendente direita",
      type: "line",
      start: [450, 220],
      end: [535, 390],
    },
    {
      name: "Diagonal ascendente direita",
      type: "line",
      start: [535, 390],
      end: [620, 65],
    },
  ],
},
X: {
  letter: "X",
  uppercase: "X",
  lowercase: "x",
  instruction:
    "Vamos desenhar a letra X! Desenha uma diagonal e depois cruza-a com a outra.",
  paths: [
    {
      name: "Diagonal descendente",
      type: "line",
      start: [300, 65],
      end: [600, 390],
    },
    {
      name: "Diagonal ascendente",
      type: "line",
      start: [600, 65],
      end: [300, 390],
    },
  ],
},

Y: {
  letter: "Y",
  uppercase: "Y",
  lowercase: "y",
  instruction:
    "Vamos desenhar a letra Y! Começa pelas duas diagonais superiores e termina com o traço vertical.",
  paths: [
    {
      name: "Diagonal superior esquerda",
      type: "line",
      start: [300, 65],
      end: [450, 225],
    },
    {
      name: "Diagonal superior direita",
      type: "line",
      start: [600, 65],
      end: [450, 225],
    },
    {
      name: "Traço vertical",
      type: "line",
      start: [450, 225],
      end: [450, 390],
    },
  ],
},

Z: {
  letter: "Z",
  uppercase: "Z",
  lowercase: "z",
  instruction:
    "Vamos desenhar a letra Z! Começa pelo traço superior, segue na diagonal e termina na base.",
  paths: [
    {
      name: "Traço superior",
      type: "line",
      start: [300, 65],
      end: [600, 65],
    },
    {
      name: "Traço diagonal",
      type: "line",
      start: [600, 65],
      end: [300, 390],
    },
    {
      name: "Traço inferior",
      type: "line",
      start: [300, 390],
      end: [600, 390],
    },
  ],
},
};
