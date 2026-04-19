// 在后面跟一个extends跟一个约束类型
function add<T extends number>(a: T, b: T){
    return a+b;
}

interface Len{
    length: number;
}
function fn<T extends Len>(a: T){
    a.length;
}
fn('111')
// fn(3) // error

let obj ={
    name:'zs',
    sex:'男'
}
type Key = keyof typeof obj; // 'name' | 'sex' 联合类型  
function ob<T extends object,K extends keyof T>(obj:T,key:K){
    return obj[key as keyof T]
}

// 可选类型
interface Data{
    name: string;
    age: number;
    sex: string;
}
type Options<T extends object> = {
    [P in keyof T]?: T[P]
}
type DataOptions = Options<Data> // {name?:string; age?:number; sex?:string} 进行了可选类型的转换