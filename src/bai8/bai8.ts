function partialUpdate<T>(obj1: T, obj2: T): T {
    // Partial :
       return {...obj1, ...obj2}
       // obj2 : age = 31
       // obj 1 : name: 'Alice', age: 30, job: 'Developer' 
}

console.log("hell  ky ");

console.log(partialUpdate(
    { name: 'Alice', age: 30, job: 'Developer' },
    { name : "helloooo" , age : 90 }
));


