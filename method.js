
        //    without map method
        
let num1 = [2,3,4,5,6,7,8];

let result = [];

for (let num2 of num1) {
    result.push(num2 * 2);
}

console.log(result);
           
                //    without filter method

let num2 = [2,3,4,5,6,7,8];

let result2 = [];

for(let yellow of num2){
    if(yellow>4)
    {
         result2.push(yellow)
    }
}

console.log(result2)

                //   without reduce method

let num3 = [2,3,4,5,6,7,8];
let count = 0;
for(let red of num3){
    count += red;
}
console.log(count)

