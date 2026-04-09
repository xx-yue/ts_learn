// 1 class 基本用法， 继承， 类型约束 implements，抽象类，静态属性和方法，
// 2.访问修饰符，readonly private protected public，抽象类，接口，泛型类，类装饰器，属性装饰器，方法装饰器，参数装饰器
// 3 super 原理
// 4静态方法
// get set 原理

interface Options {
    el: string | HTMLElement
}

interface VueClass {
    options: Options
    init(): void
}

interface Vnode {
    tag: string
    text?: string
    children?: Vnode[]
}

class Dom {

    
    public createElement(tag: string): HTMLElement {
        return document.createElement(tag)
    }
    setText(el: HTMLElement, text: string) {
        el.textContent = text
    }
    // 渲染函数 递归渲染
    render(data: Vnode) {
        let root = this.createElement(data.tag)
        if (data.children && Array.isArray(data.children)) {
            data.children.forEach(item => {
                let child = this.render(item)
                root.appendChild(child)
            })
        }
        else{
            this.setText(root,data.text||'')
        }
        return root
    }
}
// implements 实现接口，抽象类不能被实例化，抽象方法必须被实现
class Vue extends Dom implements VueClass {
    options: Options
    constructor(options: Options) {
        super() // 继承父类的属性和方法 父类的prototype.constructor.call(this) 继承父类的构造函数
        this.options = options
        this.init()
    }
    init(): void {
        let data: Vnode = {
            tag: 'div',
            children: [
                {
                    tag: 'h1',
                    text: 'hello world'
                },
            ]
        }
        let app = typeof this.options.el === 'string' ? document.querySelector(this.options.el): this.options.el
        app.appendChild(this.render(data))
    }
}

new Vue({
    el: '#app'
})