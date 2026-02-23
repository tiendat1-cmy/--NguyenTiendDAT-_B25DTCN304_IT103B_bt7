function handlesum (a,b){
    console.log(arguments);
    let sum = a + b;
    return sum;
}

// dùng hàm 
let sum = handlesum(10,5);
console.log(sum);

const handlesum = () => {

};
