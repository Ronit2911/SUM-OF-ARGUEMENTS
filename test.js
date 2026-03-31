function sumOfArguments(...args) {
    let sum = 0;
    for (let arg of args) {
        sum += arg;
    }
    return sum;
}

function printTrigonometricDegrees(degrees) {
    const radians = degrees * Math.PI / 180;
    const sinValue = Math.sin(radians);
    const cosValue = Math.cos(radians);
    const tanValue = Math.tan(radians);
    console.log(`For ${degrees} degrees:`);
    console.log(`Sin: ${sinValue.toFixed(4)}`);
    console.log(`Cos: ${cosValue.toFixed(4)}`);
    console.log(`Tan: ${tanValue.toFixed(4)}`);
}

console.log("Sum of 1, 2, 3, 4:", sumOfArguments(1, 2, 3, 4));
console.log("Sum of 5, 10, 15:", sumOfArguments(5, 10, 15));

printTrigonometricDegrees(0);
printTrigonometricDegrees(30);
printTrigonometricDegrees(45);
printTrigonometricDegrees(60);
printTrigonometricDegrees(90);