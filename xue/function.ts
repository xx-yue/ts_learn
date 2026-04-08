// 函数this

// 函数参数默认值不能和可选参数一起使用
function add(x: number = 10, y: number, c?: number): number {
    return x + y;
}

// 参数是对象类型，可以使用可选参数和默认参数
interface User {
    name: string;
    age: number;
}
function getUserInfo(user: User): User {
    return user
}

interface Obj {
    user: number[]
    add: (this: Obj, num: number) => void
}
let obj: Obj = {
    user: [1, 2, 3],
    add(this: Obj,  num: number) {
       this.user.push(num)
        console.log(this)
    }
    // add:(num:number)=>{
    //     // this.user.push(num) // 报错，this指向window
    //     console.log(this)
    // }
}
obj.add(4)
// console.log(obj.user)

// 函数重载


function add(x: number, y: number): number;


function add(x: string, y: string): string;


function add(x: any, y: any): any {


    return x + y;


}


console.log(add(1, 2))


console.log(add('1', '2'))

// 联合类型
interface Pople{
    name:string
    age:number
}
interface Man{
    sex:string
}

const  xiaoman = (man:Pople & Man):void =>{
    console.log(man)
}