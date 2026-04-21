// 避免命名冲突
namespace Test{
    let a = 1;
    export let b = 2; // 导出变量
    namespace Test2{
        let a = 1;
        export let b = 2;
    }
}

namespace ios{
    export const pushNotification = (title:string, content:string) => {
        console.log(title, content);
    }
}
namespace android{
    export const pushNotification = (title:string, content:string) => {
        console.log(title, content);
    }
}