interface A1 {
    name: string
    age: number
}
interface B1 {
    name: string
    age: number
    sex: string
}
let a5: A1 = {
    name: 'xue',
    age: 18
};
let b5: B1 = {
    name: '高富帅',
    age: 25,
    sex: '男'
}
// 协变
a5 = b5; // 协变，b5是a5的子类型，b5包含a5的所有属性

let fna = (params: A1) => {

}
let fnb = (params: B1) => {
}

// 逆变
fna = fnb; // 逆变，fnb是fna的子类型，fnb的参数类型是fna的参数类型的子类型
fnb = fna; // 逆变，fna是fnb的子类型，fna的参数类型是fnb的参数类型的子类型