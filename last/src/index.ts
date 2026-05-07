// expire 过期时间，单位秒，permanent 永久存储

import { Dictionaries } from "./enum";
import type { StorageCls, Key, Expire, Data, Result } from "./type";

export class Storage implements StorageCls {
    get<T>(key: Key): Result<T | null> {
        const value = localStorage.getItem(key);

        if (value) {
            const data: Data<T> = JSON.parse(value)
            const now = new Date().getTime();
            if (typeof data[Dictionaries.expire] == 'number' && data[Dictionaries.expire] < now) {
                this.remove(key)
                return {
                    message: '已经过期',
                    value: null
                }
            } else {
                return {
                    message: '成功',
                    value: data.value
                }
            }
        } else {

            return {
                message: 'key not found',
                value: null
            }

        }

    }
    set<T>(key: Key, value: T, expire: Expire = Dictionaries.permanent) {
        const data = {
            value,
            [Dictionaries.expire]: expire
        }
        localStorage.setItem(key, JSON.stringify(data));
    }
    remove(key: Key) {
        localStorage.removeItem(key);
    }
    clear() {

    }

}   