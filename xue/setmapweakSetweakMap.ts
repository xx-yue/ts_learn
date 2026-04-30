let set1:Set<number> = new Set()  //天然去重

console.log(set1.add(1).add(2).add(3).add(3)) // Set(3) { 1, 2, 3 }

// map的key可以引用类类型
let map1:Map<string, number> = new Map() // key-value

map1.set('a', 1).set('b', 2).set('c', 3)


// weakMap 弱项弱引用 ,weakMap的key只能是对象类型，值可以是任意类型，weakMap中的对象如果没有其他引用了，就会被垃圾回收机制回收掉
let obj2:any = {name: 'xue'} //1
let aap:any = obj //2
let weakMap1:WeakMap<object, any> = new WeakMap()   
weakMap1.set(obj2, 'xue')  //2
obj2 = null //1
aap = null //2
console.log(weakMap1.get(obj1))  //undefined,因为obj1被垃圾回收机制回收掉了