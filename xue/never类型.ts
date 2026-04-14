// 表示不存在的状态
type A = string & number // 
 
// 函数报错
function error(message: string): never {
    throw new Error(message)
}
