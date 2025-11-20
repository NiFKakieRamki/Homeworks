'use strict';

const students = [
    {name: "Иван", grades: [5, 4, 3, 5]},
    {name: "Мария", grades: [5, 5, 5, 4]},
    {name: "Алексей", grades: [3, 3, 4, 3]}
];

function calculateAverage(grades) {
    const sum = grades.reduce((acc, grade) => acc + grade, 0);
    return sum / grades.length;
}

function getStudentReport(studentsList) {
    const report = [];
    for (let i = 0; i < studentsList.length; i++) {
        const student = studentsList[i];
        const avg = calculateAverage(student.grades);
        report.push({
            name: student.name,
            averageGrade: avg
        });
    }
    return report;
};

const report = getStudentReport(students);
report.forEach(item => {
    console.log(`${item.name}: средний балл ${item.averageGrade.toFixed(2)}`);
});