let input = prompt("Введите строку или число:");

if (input === null) {
    console.log("Ошибка ввода");
} else {

    let trimmed = input.trim();

    if (input === "") {
        console.log("Ошибка ввода");
    } 
    else if (trimmed === "") {
        console.log("Пожалуйста, введите текст");
    }
    else if (!isNaN(trimmed)) {
        let num = Number(trimmed);

        if (Number.isInteger(num)) {
            console.log(`Вы ввели целое число: ${num}`);
        } else {
            console.log(`Вы ввели дробное число: ${num}`);
        }
    }
    else if (/^[A-Za-zА-Яа-яЁё]+$/.test(trimmed)) {
        console.log(`Вы ввели строку с текстом: ${trimmed}`);
    }
    else {
        console.log("Ошибка ввода, невалидный символ");
    }
}
