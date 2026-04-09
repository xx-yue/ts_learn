// ecma script 内置对象

let num:Number = new Number(123)
let reg = new RegExp('ab+c','i')

// dom
let div:HTMLDivElement = document.createElement('div')
let div2:NodeListOf<HTMLDivElement | HTMLElement> = document.querySelectorAll('div')

let local:Storage = localStorage
let promise:Promise<string> = new Promise(()=>{})
let cookie:string = document.cookie
promise.then((res:string)=>{
    
})