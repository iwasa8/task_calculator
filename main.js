const $display = document.getElementById('display');
const $number1 = document.getElementById('number1');
const $number2 = document.getElementById('number2');
const $number3 = document.getElementById('number3');
const $number4 = document.getElementById('number4');
const $number5 = document.getElementById('number5');
const $number6 = document.getElementById('number6');
const $number7 = document.getElementById('number7');
const $number8 = document.getElementById('number8');
const $number9 = document.getElementById('number9');
const $number0 = document.getElementById('number0');
const $number00 = document.getElementById('number00');
const $addButton = document.getElementById('add');
const $subtractButton = document.getElementById('subtract');
const $multiplyButton = document.getElementById('multiply');
const $divideButton = document.getElementById('divide');
const $clearButton = document.getElementById('clear');
const $equalButton = document.getElementById('equal');
const $periodButton = document.getElementById('period');

let number;
let symbolButton =  $display.textContent.endsWith('+') || $display.textContent.endsWith('-') || $display.textContent.endsWith('*') || $display.textContent.endsWith('/') || $display.textContent.endsWith('.')
 ;
function displayNumber(number) {
    $display.textContent += number;
    }
$number1.addEventListener('click', () => {
    if ($display.textContent === '0') {
        $display.textContent = '1';
    } else {
        displayNumber('1');
    }
});
$number2.addEventListener('click', () => {
    if ($display.textContent === '0') {
        $display.textContent = '2';
    } else {
        displayNumber('2');
    }
});
$number3.addEventListener('click', () => {
    if ($display.textContent === '0') {
        $display.textContent = '3';
    } else {
        displayNumber('3');
    }
});
$number4.addEventListener('click', () => {
    if ($display.textContent === '0') {
        $display.textContent = '4';
    } else {
        displayNumber('4');
    }
});
$number5.addEventListener('click', () => {
    if ($display.textContent === '0') {
        $display.textContent = '5';
    } else {
        displayNumber('5');
    }
});
$number6.addEventListener('click', () => {
    if ($display.textContent === '0') {
        $display.textContent = '6';
    } else {
        displayNumber('6');
    }
});
$number7.addEventListener('click', () => {
    if ($display.textContent === '0') {
        $display.textContent = '7';
    } else {
        displayNumber('7');
    }
});
$number8.addEventListener('click', () => {
    if ($display.textContent === '0') {
        $display.textContent = '8';
    } else {
        displayNumber('8');
    }
});
$number9.addEventListener('click', () => {
    if ($display.textContent === '0') {
        $display.textContent = '9';
    } else {
        displayNumber('9');
    }
});
$number0.addEventListener('click', () => {
        if ($display.textContent.endsWith('+') || $display.textContent.endsWith('-') 
        || $display.textContent.endsWith('*') || $display.textContent.endsWith('/') 
        || $display.textContent === '0') {
        false;
    } else {
        displayNumber('0');
    }
});
$number00.addEventListener('click', () => {
    if ($display.textContent.endsWith('+') || $display.textContent.endsWith('-') 
        || $display.textContent.endsWith('*') || $display.textContent.endsWith('/') 
        || $display.textContent === '0') {
        false;
    } else {
        displayNumber('00');
    }
});


$periodButton.addEventListener('click', () => {
    if ($display.textContent.endsWith('+') || $display.textContent.endsWith('-') || $display.textContent.endsWith('*') || $display.textContent.endsWith('/') || $display.textContent.endsWith('.')) {
        false;
    }else {
        displayNumber('.');
    }
});

$addButton.addEventListener('click', () => {
    if ($display.textContent.endsWith('+') || $display.textContent.endsWith('-') || $display.textContent.endsWith('*') || $display.textContent.endsWith('/') || $display.textContent.endsWith('.')) {
 $display.textContent = $display.textContent.slice(0, -1);
 displayNumber('+');
}else {
displayNumber('+');
}
});

$subtractButton.addEventListener('click', () => {
    if ($display.textContent.endsWith('+') || $display.textContent.endsWith('-') || $display.textContent.endsWith('*') || $display.textContent.endsWith('/') || $display.textContent.endsWith('.')) {
 $display.textContent = $display.textContent.slice(0, -1);
 displayNumber('-');
}else {
displayNumber('-');
}
});


$multiplyButton.addEventListener('click', () => {
    if ($display.textContent.endsWith('+') || $display.textContent.endsWith('-') || $display.textContent.endsWith('*') || $display.textContent.endsWith('/') || $display.textContent.endsWith('.')) {
 $display.textContent = $display.textContent.slice(0, -1);
 displayNumber('*');
}else {
displayNumber('*');
}
});

$divideButton.addEventListener('click', () => {
    if ($display.textContent.endsWith('+') || $display.textContent.endsWith('-') || $display.textContent.endsWith('*') || $display.textContent.endsWith('/') || $display.textContent.endsWith('.')) {
 $display.textContent = $display.textContent.slice(0, -1);
 displayNumber('/');
}else {
displayNumber('/');
}
});

$clearButton.addEventListener('click', () => $display.textContent = '0');
$equalButton.addEventListener('click', () => {
    try {
        const result = eval($display.textContent);
        $display.textContent = result.toString();
    } catch (error) {
        $display.textContent = '0';
    }
});
