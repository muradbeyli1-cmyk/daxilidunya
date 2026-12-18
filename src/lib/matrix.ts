// Doğum məlumatlarından daxili təməl göstəricilər (hesabatda mənbəyi göstərilmir).
const digitSum = (n: number) => String(n).split("").reduce((s, c) => s + Number(c), 0);
export function reduce22(n: number): number {
  let x = Math.abs(n);
  while (x > 22) x = digitSum(x);
  return x === 0 ? 22 : x;
}

export interface MatrixNumbers {
  core: number; // əsas xarakter
  emotional: number;
  talent: number;
  mission: number;
  centre: number;
  pastLesson: number;
  futureLesson: number;
  bond: number;
}

export function computeMatrix(birthDate: string): MatrixNumbers {
  const [y, m, d] = birthDate.split("-").map(Number);
  const A = reduce22(d);
  const B = reduce22(m);
  const C = reduce22(digitSum(y));
  const D = reduce22(A + B + C);
  const E = reduce22(A + B + C + D);
  return {
    core: A, emotional: B, talent: C, mission: D, centre: E,
    pastLesson: reduce22(A + B), futureLesson: reduce22(B + C), bond: reduce22(A + C),
  };
}
