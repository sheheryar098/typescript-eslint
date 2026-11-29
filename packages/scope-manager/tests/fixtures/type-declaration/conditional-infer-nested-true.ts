type Test<T> = T extends (T extends unknown ? infer R : never) ? R : never;
