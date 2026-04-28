// 混入
let a12:any={
    age:18,
    name:'zs'
}
let b:any={
    age:20,
}
// 都是浅拷贝
let c1 ={...a,...b}
let c2 = Object.assign({},a,b)
console.log(c1); // { age: 20, name: 'zs' }
console.log(c2); // { age: 20, name: 'zs' }
// 深拷贝
structuredClone(a12)

// 插件类型的混入
class Logger1{
    log(msg:string){
        console.log(msg)
    }
}

class App1{
    run(){
        console.log('app is running')
    }
}
class Html{
    render(){
        console.log('render html')
    }
}

type Constructor<T> = new (...args:any[]) => T
function pluginMixins<T extends Constructor<App1>>(Base:T){
    return class extends Base{
        // TypeScript 混入模式不支持 private 成员
        Logger: Logger1
        Html: Html

        constructor(...args:any[]){
            super(...args) // 调用父类的构造函数
            this.Logger = new Logger1()
            this.Html = new Html()
        }
        logMessage(msg:string){
            this.Logger.log(msg)
        }
        run(){
            super.run() // 保留父类功能
            this.Logger.log('app is running')
        }
        render(){
            this.Html.render()
            this.Logger.log('render html')
        }
    }

}
const mixins = pluginMixins(App1)
const app = new mixins()
app.run() // app is running