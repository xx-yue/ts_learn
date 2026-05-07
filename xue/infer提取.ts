type Arr = ['a', 'b', 'c'];

type First<T extends any[]> = T extends [infer F, ...any[]] ? F : never;
type a = First<Arr>;

type Last<T extends any[]> = T extends [...any[], infer L] ? L : never;
type b = Last<Arr>;

type pop<T extends any[]> = T extends [...infer R, any] ? R : never;
type c = pop<Arr>;

type push<T extends any[], U> = [...T, U];
type d = push<Arr, 'd'>;

// infer递归
type Arra = [1, 2, 3, 4];
type Reverse<T extends any[]> = T extends [infer F, ...infer R] ? [...Reverse<R>, F] : T;

type e = Reverse<Arra>;