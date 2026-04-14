// 
let str
str = 'hello world'

// extends是包含的意思
// 左边的值，会作为右边类型的子类型
// 1.any unknown 
// 2.Object
// 3.Number
// 4.number string
// 5.never
type num = {} extends 6 ? 1 : 0;
