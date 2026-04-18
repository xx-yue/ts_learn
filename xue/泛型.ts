// 泛型 动态类型 解决类型不确定的问题，减少类型判断的次数 
function createArray<T>(length: number, value: T): Array<T> {
  let result: T[] = [];
  for (let i = 0; i < length; i++) {
    result[i] = value;
  }
  return result;
}

type A<T> = string | T | number;
let a: A<null> = null;

interface Data<T>{
  msg:T;
}

let data:Data<number> = {
  msg:123
}
function add<T,K>(a:T,b:K): [T,K]{

  return [a,b];

}

// 泛型约束一般在接口中使用
const axios = {
  get<T>(url:string):Promise<T>{
    return new Promise((resolve,reject)=>{
      let xhr:XMLHttpRequest = new XMLHttpRequest();
      xhr.open('GET',url,true);
      xhr.onreadystatechange = ()=>{
        if(xhr.readyState === 4 &&xhr.status === 200){ // 4 代表请求完成
            resolve(JSON.parse(xhr.responseText))
        }
      }
      xhr.send(null);// 发送请求
    })
  }
}