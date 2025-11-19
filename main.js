'use strict';

// Задача 1: Профиль пользователя:

const userProfile = {
    username: 'developer123',
    email: 'dev@example.com',
    age: 25,
    isLoggedIn: true
};

console.log(userProfile.email);

userProfile.age = 26;
console.log(userProfile.age);

userProfile.userLocation = 'New York';

console.log(userProfile.userLocation);


//Задача 2: Объект Автомобиль с методом:

const car = {
    brand: 'BMW',
    model: 'X3',
    year: 2020,
    isEngineOn: false,
    startEngine: function() {
        this.isEngineOn = true;
        console.log(`Двигатель ${this.brand} ${this.model} запущен.`);
    },

    stopEngine: function() {
        this.isEngineOn = false;
        console.log(`Двигатель ${this.brand} ${this.model} заглушен.`);
    }
};


//Задача 3: Подсчет зарплат:

const salaries = {
    ivan: 1200,
    maria: 1500,
    petr: 1100,
    anna: 1600
};

let totalSum = 0;

for (let key in salaries) {
    totalSum +=salaries[key];
}

console.log(totalSum);