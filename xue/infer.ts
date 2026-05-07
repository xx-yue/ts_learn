// 推导泛型函数
// infer关键字只能在条件类型中使用，表示推导出一个类型变量，推导出的类型变量只能在条件类型的true分支中使用
// 获取promise的返回的参数
interface User {
    name: string;
    age: number;
}
type PromiseType = Promise<User>
type GetPromiseType<T> = T extends Promise<infer R> ? R : any;

let obj333 = { name: 'zs', age: 18 };
type Bar<T> = T extends { name: infer N, age: infer N } ? N : T;
type T = Bar<typeof obj333>;

