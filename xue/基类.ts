
// abstract 所定义抽象类 都只能描述，不能实现
// 抽象类无法被实例化，抽象类只能被继承，抽象类中的抽象方法必须被子类实现
abstract class Vue {
    name: string
    constructor(name: string) {
        this.name = name
    }
    getName():string{
        return this.name
    }
    abstract init(name: string): void
}

// 使用派生类继承抽象类，必须实现抽象类中的抽象方法
class App extends Vue {
    constructor(name: string) {
        super(name)
    }
    init(name: string): void {
        
    }
    setName(name: string){
        this.name = name;
    }
}
const react = new App('react')
react.setName('vue');
console.log(react.getName())