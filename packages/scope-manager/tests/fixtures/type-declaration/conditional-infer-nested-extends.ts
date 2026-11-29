type Test<T> = T extends (T extends infer R ? R : never) ? R : never;
