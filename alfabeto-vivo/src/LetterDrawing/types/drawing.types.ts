
export type Coordinate = [number, number];

export type DrawingPoint = [
  number,
  number,
  number
];

export type LetterPath = {
  name: string;
  start: Coordinate;
  end: Coordinate;
};

export type LetterGuide = {
  letter: string;
  paths: LetterPath[];
};
