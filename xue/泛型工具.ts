interface User1 {
    address: string;
    name: string;
    age: number;
}

// type CoustomPartial<T> = {
//     [P in keyof T]?: T[P];
// }
type PartialUser = Partial<User1>;

// type CoustomRequired<T> = {
//     [P in keyof T]-?: T[P];
// }
type RequiredUser = Required<User1>;

// type CoustomPick<T, K extends keyof T> = {
//     [P in K]: T[P];
// }
type PickUser = Pick<User1, 'name' | 'age'>;

// 只能是never，不能是其他类型，never在联合类型中表示不存在的类型
// type CoustomExclude<T, K> = T extends K ? never : T;
type ExcludeUser = Exclude<'name' | 'age' | 'address', 'name'>;

type CounstomOmit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
type OmitUser = Omit<User1, 'name'>;

// Partial 将类型的属性变为可选
// Required 将类型的属性变为必选
// Pick 从类型中选择一些属性来构造一个新的类型
// Exclude 从类型中排除一些属性来构造一个新的类型
// Omit 从类型中排除一些属性来构造一个新的类型