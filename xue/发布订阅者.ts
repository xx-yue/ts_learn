// electron 发布订阅者
// vue2 发布订阅者
// dom2 发布订阅者

document.addEventListener('click', () => {
    console.log('click')
})

// 监听器,也可以删除

document.addEventListener('asd', () => {
    console.log('click')
}, {
    once: true   // 只监听一次
})
const e = new Event('asd') //订阅中心
document.dispatchEvent(e) //发布
document.dispatchEvent(e) //发布
document.dispatchEvent(e) //发布
document.dispatchEvent(e) //发布



// 实现once,on ,off ,emit ,订阅中心Map<事件，[Function]订阅者集合>
interface I {
    events: Map<string, Function[]> // 事件和订阅者集合,后面数组是可以监听多个订阅者的
    once: () => void  // 只监听一次
    on: () => void // 订阅
    off: () => void // 取消订阅
    emit: () => void // 发布
}
class Emitter implements I {
    events: Map<string, Function[]>
    constructor() {
        this.events = new Map()
    }
    once(event:string,callback:Function) {
        // 创建也给自定义函数，通过on触发， 触发完成之后通过off取消订阅
        const cb = (...args:any[])=>{
            callback(...args)
            this.off(event, cb) // 取消订阅
        }
        this.on(event, cb)

    }
    on(event:string,callback:Function) {
        // 如果没有这个事件，就创建一个数组
        if(this.events.has(event)) {
            const callbacks = this.events.get(event) as Function[]
            callbacks.push(callback)
        }else{
            this.events.set(event,[callback])
        }
    }
    off(event:string,callback?:Function) {
        const callbacks = this.events.get(event) as Function[]
        if(callbacks) {
            if(callback) {
                callbacks.splice(callbacks.indexOf(callback), 1)
            } else {
                callbacks.length = 0
            }
        }
    }
    emit(event:string,...args:any[]) {
        const callbacks = this.events.get(event) as Function[]
        if(callbacks) {
            callbacks.forEach(fn=> {
                fn(...args)
            })
        }
    }
}


const bus = new Emitter();
const fn1 = (b:boolean,n:number) => {
    console.log(b, n)
}
bus.on('message', fn1)
bus.on('message', (b:boolean,n:number) => {
    console.log(b, n)
})
bus.off('message', fn1) // 取消订阅,如果不传fn1,就取消所有订阅者
bus.once('message', fn1) // 只监听一次,发布一次就取消订阅
bus.emit('message',false,1)