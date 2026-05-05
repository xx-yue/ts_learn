// 1.Record
// 2.ReturnType

// 对象的key只能是 string，number，symbol
type CustomRecord<K extends string | number | symbol, T> = {
    [P in K]: T;
}
type Key1 = 'c1' | 'd1' | 'e1';
type Value = 'a' | 'b' | 'c';
let obj5: Record<Key1, Value> = { //使用Record key不能少
    c1: 'a',
    d1: 'b',
    e1: 'c'
}


type CustomReturnType<T extends Function> = T extends (...args: any) => infer R ? R : any; 
const fn123 = () => {
    return [12, 34, 56, true]
}
type arrNum = ReturnType<typeof fn123>;