// 定义一个接口
// interface 任意key
// interface 接口继承
// interface 定义函数类型
// 不能多余属性，不能少属性
interface Assss{
    name: string;

    age?: number;
    [propName:string]:any // 任意属性
}
let a:Assss = {
    name:'张三',
    age:18
}

// 二维数组
let arr:number[][] = [[1,2],[3,4]]

let arr1:any[] =[1,[],{},()=>{}]