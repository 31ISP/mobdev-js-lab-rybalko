const sentence = "  javascript — это просто!  ".trim()
console.log(sentence[0].toUpperCase() + sentence.slice(1))

const famalia = "Иванов"
const name = "Иван"
const group = "ИСР-21"
const ball = "4.75"
console.log(`Студент ${famalia} ${name}, группа ${group}, средний балл: ${ball}`)

const data = "2025-03-15";
const mydate = data.split("-");
const date = `${mydate[2]}.${mydate[1]}.${mydate[0]}`
console.log(date);

const text = "Node.js разработчик"
console.log(text.startsWith("Node"))
console.log(text.endsWith("разработчик"))

console.log("42".padStart(8, "0")) 
