const book = {
    title: "Мастер и Марагрита",
    author: "Булгаков М.А.",
    year: 1967,
    pages: 480,
    available: true,
    info() {
return `${this.title}, ${this.author}, ${this.year} г., ${this.pages} стр.`
    }
}
console.log(book.info())

const {title, author, rating = 0 } = book
console.log(title, author, rating)

const students = [
  { name: "Анна", grade: 4.8, passed: true },
  { name: "Борис", grade: 2.9, passed: false },
  { name: "Вера", grade: 3.5, passed: true },
  { name: "Григорий", grade: 4.1, passed: true },
  { name: "Дарья", grade: 2.5, passed: false },
]

console.log(students.filter(students  => students.passed == true).map(students => students.name))
console.log(students.find(students => students.grade > 4.5))
const avg = students.reduce((acc, students) => acc + students.grade, 0)/students.length
console.log(avg.toFixed(2))

function mergeUsers(u1, u2) {
    return{...u1, ...u2}
}
const u1 = { name: "Иван", age: 20, city: "Казань" }
const u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" }
console.log(mergeUsers(u1, u2))

function countByField(arr, field) {
    return arr.reduce((acc, item) => {
        acc[item[field]] = (acc[item[field]] || 0) + 1;
        return acc;
    }, {});
}
console.log(countByField(students, "passed"))