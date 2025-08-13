function reverseArray<T>(arr: T[]): T[] {
    return arr.slice().reverse();
    //slice : tạo một bản sao để không ảnh hưởng tới mảng gốc
    // reverse : đảo ngược mảng
}

console.log(reverseArray([1,2,3,4]));
