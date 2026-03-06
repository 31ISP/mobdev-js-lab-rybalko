const students = [4, 5, 3, 5, 2, 4, 5, 3]
const sr = students.reduce((acc, students) => acc + students, 0)/students.length
console.log(sr.toFixed(2))

const oc = students.filter(students  => students > 3).map(students => `Оценка: ${students}`)
console.log(oc)  

const food = ["банан", "яблоко", "вишня", "абрикос", "груша"]
console.log(food.sort().join())

const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]

console.log(products.filter(products => products.price < 10000))
console.log(products.map( products => products.name))
console.log(products.reduce((acc, products) => acc + products.price, 0))

const numbers = [12, 45, 7, 33, 18]
console.log(numbers.some( numbers => numbers > 40))
console.log(numbers.every(numbers => numbers > 5))