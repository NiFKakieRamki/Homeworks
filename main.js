'use strict';


// Задание 1: Базовые операции с текстом

const originParagraph = 'Исходный текст этого параграфа';
const paragraph = document.getElementById('text-element');

function changeText() {
    paragraph.textContent = 'Текст был изменен!'
}

function addText() {
    paragraph.textContent = paragraph.textContent + '(дополнено)';
}

function resetText() {
    paragraph.textContent = originParagraph;
}




// Задание 2: Безопасность textContent vs innerHTML

function safeOutput() {
    const userInput = document.getElementById('user-input').value;
    document.getElementById('safe-output').textContent = 'Безопасная зона: ' + userInput;
}

function unsafeOutput() {
  const userInput = document.getElementById('user-input').value;
  document.getElementById('unsafe-output').innerHTML = 'Небезопасная зона: ' + userInput;
}






// Задание 3: Динамическое создание контента

function addSimpleContent() {
    const newElement = document.createElement('p');
    newElement.textContent = 'Новый текстовый блок';
    const container = document.getElementById('dynamic-content');
    container.append(newElement);
}

function addHTMLContent() {
    const dynamicContent = document.getElementById('dynamic-content');
    dynamicContent.innerHTML += `
        <div>
        <h3>Это новый заголовок</h3>
        <p>Это новый элемент</p>
        <ul>
            <li>Элемент 1</li>
            <li>Элемент 2</li>
            <li>Элемент 3</li>
        </ul>
    </div>
    `
}

function clearContent() {
    const container = document.getElementById('dynamic-content');
    container.innerHTML = ' ';
}





// Задание 4: Управление стилями

const demoBlock = document.getElementById('style-demo');

function changeColor() {
    demoBlock.style.backgroundColor = 'lightBlue';
}

function changeSize() {
    demoBlock.style.width = '300px';
    demoBlock.style.height = '100px';
}

function addBorder() {
    demoBlock.style.borderRadius = '10px';
    demoBlock.style.boxShadow = '2px 2px 4px gray';

}

function resetStyles() {
    demoBlock.style.backgroundColor = '';
    demoBlock.style.width = '';
    demoBlock.style.height = '';
    demoBlock.style.borderRadius = '';
    demoBlock.style.boxShadow = '';
}




// Задание 5: Профиль пользователя

function updateName() {
    const nameInput = document.getElementById('name-input').value;
    document.getElementById('user-name').textContent = nameInput;
}

function updateTitle() {
    const titleInput = document.getElementById('title-input').value;
    document.getElementById('user-title').textContent = titleInput;
}

function updateBio() {
    const bioInput = document.getElementById('bio-input').value;
    document.getElementById('user-bio').textContent = bioInput;
}

function highlightProfile() {
    const profile = document.getElementById('user-profile');

    profile.style.backgroundColor = 'lightblue';
    profile.style.border = '2px solid gray';
    profile.style.padding = '10px';
    profile.style.borderRadius = '8px';
}

function resetProfile() {
    document.getElementById('user-name').textContent = 'Иван Иванов';
    document.getElementById('user-title').textContent = 'Студент';
    document.getElementById('user-bio').textContent = 'Люблю изучать JavaScript';

    document.getElementById('name-input').value = '';
    document.getElementById('title-input').value = '';
    document.getElementById('bio-input').value = '';

    const profile = document.getElementById('user-profile');
    profile.style.backgroundColor = '';
    profile.style.border = '';
    profile.style.padding = '';
    profile.style.borderRadius = '';
}