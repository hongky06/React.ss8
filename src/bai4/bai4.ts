function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

const person = { name: "An", age: 19 };
const student = { id: "SV001", major: "Korean Language" };

const merged = mergeObjects(person, student);
console.log(merged);
