function loc(arr) {
    // ràng buộc T phải là kiểu dữ liệu number 
    // truyền vào arr : T dạng mảng
    // trả về T[]
    return arr.filter(function (item) {
        return item % 2 === 0;
    });
}
let a = loc([1, 2, 3, 4, 5, 6]);
console.log(a);
console.log(a.length);
export {};
//# sourceMappingURL=bai5.js.map