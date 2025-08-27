// Валидатор формы АвтоВыбор НН
console.log('🧪 Запуск проверки формы АвтоВыбор НН...');

// Проверка наличия формы
const form = document.getElementById('autoSelectionBrief');
if (!form) {
    console.error('❌ Форма с ID "autoSelectionBrief" не найдена!');
} else {
    console.log('✅ Форма найдена');
    console.log('📍 Action:', form.action);
    console.log('📍 Method:', form.method);
}

// Проверка всех полей с name
const fieldsWithName = form.querySelectorAll('[name]');
console.log(`📋 Найдено полей с атрибутом name: ${fieldsWithName.length}`);

fieldsWithName.forEach((field, index) => {
    const name = field.getAttribute('name');
    const type = field.type || field.tagName.toLowerCase();
    const required = field.hasAttribute('required') ? '(обязательное)' : '';
    console.log(`${index + 1}. ${name} [${type}] ${required}`);
});

// Проверка кнопки отправки
const submitButton = document.querySelector('button[type="submit"]');
if (!submitButton) {
    console.error('❌ Кнопка отправки не найдена!');
} else {
    console.log('✅ Кнопка отправки найдена');
    console.log('📍 Form attribute:', submitButton.getAttribute('form'));
}

// Проверка обязательных полей
const requiredFields = form.querySelectorAll('[required]');
console.log(`🔒 Обязательных полей: ${requiredFields.length}`);

// Функция тестирования отправки
function testFormSubmission() {
    console.log('🧪 Тестирование отправки формы...');
    
    // Заполняем обязательные поля тестовыми данными
    const testData = {
        'Имя клиента': 'Тестовый Клиент',
        'Телефон': '+7 (999) 123-45-67',
        'Бюджет': '700000-1000000',
        'Регион поиска': 'Нижний Новгород',
        'Год от': '2018',
        'Год до': '2023',
        'Тип кузова': 'седан',
        'КПП': 'автомат',
        'Тип двигателя': 'бензин',
        'Макс. пробег': 'до 150000'
    };
    
    Object.entries(testData).forEach(([name, value]) => {
        const field = form.querySelector(`[name="${name}"]`);
        if (field) {
            if (field.type === 'radio') {
                const radioOption = form.querySelector(`[name="${name}"][value="${value}"]`);
                if (radioOption) radioOption.checked = true;
            } else {
                field.value = value;
            }
            console.log(`✏️ Заполнено: ${name} = ${value}`);
        }
    });
    
    console.log('✅ Тестовые данные заполнены');
    console.log('🚀 Готово к отправке! Нажмите кнопку "Подобрать авто"');
}

// Экспортируем функцию для ручного вызова
window.testFormSubmission = testFormSubmission;

console.log('✅ Проверка завершена');
console.log('💡 Для заполнения тестовыми данными выполните: testFormSubmission()');