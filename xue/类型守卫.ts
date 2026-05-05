// 1, 类型收缩，类型收窄
// typeof 有缺陷，比如数组，对象，函数，null，undefined 都是object
// const isString = (str: any) => {
//   return typeof str === 'string'
// }
// const  isArr =(arr: any) => {
//     return Array.isArray(arr)
// }



// 2，类型谓词，自定义类型守卫

const isObj = (arg: any): arg is object => {
    // return Object.prototype.toString.call(arg) === '[object Object]'
    return ({}).toString.call(arg) === '[object Object]'
}
const isNum = (num: any): num is number => {
    return typeof num === 'number'
}
const isStr = (str: any) => {
    return typeof str === 'string'
}
const isFun = (fun: any) => {
    return typeof fun === 'function'
}
const fn3 = (data: any) => {
    if (isObj(data)) {
        console.log('obj', data)
        let val;
        Object.keys(data).forEach(key => {
            val = data[key]
            if (isNum(val)) {
                data[key] = val.toFixed(2)
            }
            if (isStr(val)) {
                data[key] = val.trim();
            }
            if (isFun(val)) {
                // val(); // 执行函数,通过变量调用函数，会丢失this指向，this指向window
                data[key]();// 通过对象调用函数，this指向对象

            }
        })
        // 不能使用for in 遍历对象，因为for in 会遍历原型链上的属性
    }
}

let obj3 = {
    a: 100.234,
    b: 'test',
    c: function () {
        console.log(this); // this指向obj3
        return this.a
    },
    // d:()=>{
    //     console.log(this); // 箭头函数没有this，this指向外层作用域，这里指向window
    // }
}
fn3(obj3)