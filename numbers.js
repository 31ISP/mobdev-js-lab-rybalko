const temperature = 36.6789
console.log(temperature.toFixed(1))

const a = 17
const b = 5
console.log(Math.floor(a / b))
console.log(a % b)  

const r = Math.floor(Math.random() *10) + 1
console.log(r)

console.log(isNaN("100" / 5))      
console.log(isNaN("сто" / 5)) 

const numbers = [14, -3, 77, 0, -100, 42]
console.log(Math.max(...numbers))
console.log(Math.min(...numbers))