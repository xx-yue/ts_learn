// proxy 代理的  13个方法 参数相同
// Reflect 反射的 13个方法 参数相同
// mobx 状态管理库 observable

let person = {
    name: 'xue',
    age: 18
}
// proxy 支持对象，数组，函数，set,map
// let personProxy = new Proxy(person,{
//     get(){

//     },
//     // 赋值
//     // person，name xxx person
//     set(target,key,value,receiver){
//         return true
//     },
//     // 拦截函数的调用
//     apply(target,thisArg,args){

//     },
//     // 拦截对象属性的删除
//     has(target,key){

//     },
//     ownKeys(target){
//         return ['name','age']
//     },
//     // 拦截对象属性的读取,拦截new
//     construct(){

//     },
//     // 拦截删除的操作
//     delecteProperty(target,keyd){
//     }
// });


let personProxy = new Proxy(person, {
    get(target, key, receiver) {
        if (target.age > 18) {
            return Reflect.get(target, key, receiver)
        } else {
            return '18岁以下'
        }
    }
});

console.log(personProxy.age) // 18岁以下
console.log(Reflect.get(person, 'age')) // 18

// 常见的代理对象的场景
// server:{  
//     proxy:{
//         '/api':{
//             target:'http://localhost:3000', // 代理的目标地址
//         }
//     }
// }


// 观察者模式

const list: Set<Function> = new Set();

const autorun = (cb: Function) => {
    if(!list.has(cb)){
        list.add(cb)
    }
}

const observable = <T extends object>(params: T) => {
    return new Proxy(params, {
        set(target, key, value, receiver) {
            const result = Reflect.set(target, key, value, receiver)
            list.forEach(fn => fn())
            return result
        }
    })
}

const personProxy2 = observable({
    name: 'xue2',
    age: 89
})
autorun(() => {
    console.log('name', personProxy2.name)
})