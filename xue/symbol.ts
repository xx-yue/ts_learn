// symbol 类型
let a1:symbol = Symbol(1)  //唯一的
let a2:symbol = Symbol(1)  
console.log(a1,a2)  // Symbol(1) Symbol(1)

console.log(a1 === a2)  // false

// for Symbol.for() 通过字符串创建一个全局唯一的 Symbol 值
let a3:symbol = Symbol.for('a3')
let a4:symbol = Symbol.for('a3')
console.log(a3 === a4)  // true

let obj ={
    name: 'xue',
    [a1]: 'a1',
    [a2]: 'a2'
}
console.log(obj)  // { name: 'xue', [Symbol(1)]: 'a1', [Symbol(1)]: 'a2' } 

// 要读取 obj中的key 只能使用Reflect.ownKeys()方法
console.log(Reflect.ownKeys(obj))  // [ 'name', Symbol(1), Symbol(1) ]



// 生成器
function* gen(){
    yield Promise.resolve(1) // 同步异步
    yield 2
    yield 3
}

const man = gen()
// 固定用法next() , 按照顺序执行yield
console.log(man.next())  // { value: Promise { <pending> }, done: false }
console.log(man.next())  // { value: 2, done: false }
console.log(man.next())  // { value: 3, done: false }
console.log(man.next())  // { value: undefined, done: true }  // done: true 代表迭代器已经完成迭代



// 2.迭代器
let set:Set<number> = new Set([1,1,2,2,3,3]) // set集合中不能有重复的元素
console.log(set)  // Set { 1, 2, 3 }

let map:Map<any,any> = new Map();
let Arr = [1,2,3]
map.set(Arr,'arr')
console.log(map)  // Map { [ 1, 2, 3 ] => 'arr' }  // map集合中可以有重复的元素

function args(){
    console.log(arguments) //伪数组
}


// 通过迭代器遍历
const each = (value:any)=>{
    let It:any = value[Symbol.iterator]()  // 迭代器
    let next:any = {done: false}

    while(!next.done) {
        next = It.next()
        if(!next.done) {
            console.log(next.value)
        }
    }
}
console.log(each(map)); // 1 2 3

// 迭代器的   不可以对对象进行迭代
for(let value of set){
    console.log(value)
}

// 数组的结构，底层原理是调用iterator接口
  