// 数组变种
let arr:[number,boolean] = [1, false]
arr.push(2) // 元组类型的数组可以使用push方法添加元素，但是不能使用索引访问新增的元素

type first = typeof arr[0]
