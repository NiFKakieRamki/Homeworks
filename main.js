'use strict';


// Задача: Список задач
console.log('ЗАДАЧА: СПИСОК ЗАДАЧ');

let tasks = ["Выучить основы JS", "Помыть посуду", "Купить продукты"];

function addTask(list, taskName) {
    if (list.includes(taskName)) {
        console.log('Задача уже существует');
    } else {
        list.push(taskName);
        console.log(`Задача "${taskName}" успешно добавлена`);
    }
}

function completeTask(list, taskName) {
    const index = list.indexOf(taskName);
    if (index !== -1) {
        list.splice(index, 1);
    } else {
        console.log('Задача не найдена');
    }
}

addTask(tasks, 'Помыть посуду');
addTask(tasks, 'Выпить кофе');
addTask(tasks, 'Выпить кофе');

console.log(tasks);

completeTask(tasks, 'Выпить кофе');

console.log(tasks);





// Задача: форматирование имён
console.log('ЗАДАЧА: ФОРМАТИРОВАНИЕ ИМЁН');

const names = ["иван", "АННА", "петр", "ОЛЬГА"];

function formatNames(namesArray) {
    return namesArray.map(name => {

        const firstLetter = name.charAt(0).toUpperCase();

        const restOfName = name.slice(1).toLowerCase();

        return firstLetter + restOfName;
    });
}

const formattedNames = formatNames(names);
 
console.log('Исходный массив:', names);
console.log('Отформатированный массив:', formattedNames);





// Задача: Отбор Студентов
console.log('ЗАДАЧА: ОТБОР СТУДЕНТОВ');

const students = [
  { name: "Иван", score: 120 },
  { name: "Мария", score: 95 },
  { name: "Алексей", score: 150 },
  { name: "Светлана", score: 80 },
  { name: "Дмитрий", score: 101 }
];

function getPassingStudents(studentsList, passingScore) {
    return studentsList.filter(student => student.score >= passingScore);
}

const passingStudents = getPassingStudents(students, 100);

console.log(passingStudents);

