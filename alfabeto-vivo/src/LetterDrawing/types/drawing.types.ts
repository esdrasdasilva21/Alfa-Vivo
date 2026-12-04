
export type Coordinate = [number, number];

export type DrawingPoint = [
  number,
  number,
  number
];

export type LetterPathType = "line" | "quadratic" | "cubic";

export type LetterPath = {
  name: string;
  type: LetterPathType;
  start: Coordinate;
  end: Coordinate;

  // Utilizado em percursos curvos.
  controlPoint?: Coordinate;
  controlPoint2?: Coordinate;
};

export type LetterGuide = {
  letter: string;
  uppercase: string;
  lowercase: string;
  paths: LetterPath[];
  instruction: string;
};
