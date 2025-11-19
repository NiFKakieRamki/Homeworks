'use strict';

let hunger = 50;
let happiness = 50;
let health = 50;
let isRunning = true;

while (isRunning) {
    const menu = 
    `Ваш питомец: 
    Голод: ${hunger}
    Счастье: ${happiness}
    Здоровье: ${health}
    ---
    Чем займёмся?
    1. Кормить
    2. Играть
    3. Уложить спать
    4. Ничего не делать
    5. Выход
    `;

    const choice = prompt(menu);

    switch (choice) {
        case '1':
            hunger -= 15;
            happiness -= 5;
            break;

        case '2':
            happiness += 15;
            hunger += 5;
            break;

        case '3':
            health += 20;
            hunger += 5;
            break;

        case '4':
            break;

        case '5':
            isRunning = false;
            alert('Вы закончили игру');
            break;


    }

    hunger += 5; 
    happiness -= 5; 
    health -= 5;

    hunger = Math.max(0, Math.min(100, hunger));
    happiness = Math.max(0, Math.min(100, happiness));
    health = Math.max(0, Math.min(100, health));

    if (health <= 0) {
        alert('Ваш питомец заболел и не выдержал... Игра окончена.');
        isRunning = false;
        continue;
    }

    if (hunger >= 80) {
        alert('Питомец очень голоден! Нужно покормить!');
    }

    if (happiness <= 20) {
        alert('Питомец грустит... Ему нужно внимание!');
    }

    if (hunger < 50 && happiness > 50 && health > 50) {
        alert('Ваш питомец в отличном настроении и здоров!');
    }
    

}