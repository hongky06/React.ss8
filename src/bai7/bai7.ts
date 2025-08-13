function flatten <T extends number>(arr:T[][]):T[] {
    let a:T[] =[];
    for (const i of arr) {
        a.push(...i)
    }
    return a
    
}
console.log(flatten([[1,2,3,4],[1,2,3]]));
