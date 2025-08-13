function findElement <T> (arr:T[]  , value :T) : boolean {
       return arr.some(function(item) {
            return item === value
       });
}

console.log(findElement([1, 2, 3], 2)); 
