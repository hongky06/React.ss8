function flatten(arr) {
    let a = [];
    for (const i of arr) {
        a.push(...i);
    }
    return a;
}
console.log(flatten([[1, 2, 3, 4], [1, 2, 3]]));
export {};
//# sourceMappingURL=bai7.js.map