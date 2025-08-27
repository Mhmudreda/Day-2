


let arr =[1, 2 , 3 , 4 , 5 ,-1 , -3, -5 , -2]
let sumPositive = 0;
let totalOfNum = 0;

for( let i = 0 ; i <arr.length ; i++)
{

    // to skip negative num

    if( arr[i] < 0){
        continue;
    }
    sumPositive +=arr[i];

}
console.log(sumPositive);

//============= To sum all num of arr ============================

for( let i = 0 ; i <arr.length ; i++)
{

    totalOfNum +=arr[i]

}
console.log(totalOfNum);

arr.push(10);
console.log(arr);
arr.shift()
console.log(arr);




