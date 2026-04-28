// 1. 类装饰器
// 2.属性装饰器
// 3.参数装饰器
// 4.方法装饰器
// 5.装饰器工厂
// 6.import 'reflect-metadata' 反射元数据
// 7.axios
import axios from 'axios'
import 'reflect-metadata'
const Base = (name: string) => {
    const fn: ClassDecorator = (target) => {
        console.log(target);
        target.prototype.xiaoman = '小满'
        target.prototype.eat = function () {
            console.log('吃饭');
        }
    }
    return fn
}
const Get = (url: string) => {
    const fn: MethodDecorator = (target, _key, descripter) => {
        const key = Reflect.getMetadata('key', target)
        console.log(target, key, descripter);
    }
    return fn
}

const Result = () => {
    const fn: ParameterDecorator = (target,key,index) => {
        Reflect.defineMetadata('key', 'value', target)
        console.log(target,key,index);
    }
    return fn
}

@Base('xiaou') // 装饰器工厂
class Http {
    @Get('/xxx') // 方法装饰器
    getList(@Result() data: any) {
        console.log('获取列表');
    }
    @Post()
    create() {

    }

}

const http = new Http() as any
http.eat() // 吃饭