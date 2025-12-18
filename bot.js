const TelegramBot = require('node-telegram-bot-api');
require('dotenv').config();

const token = process.env.BOT_TOKEN;

if (!token) {
    console.error('❌ Ошибка: Токен бота не найден!');
    console.log('Создайте файл .env с содержимым: BOT_TOKEN=ваш_токен');
    process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

console.log('Бот успешно запущен!');
console.log('Ожидаю команды...');

// Ваше ФИО
const CREATOR_NAME = 'Шепелин Кирилл Г.';
const OCTAGON_SITE = 'https://octagon-students.ru/';
const GITHUB_LINK = 'https://github.com/kirill10508';

// Команда /start
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const firstName = msg.from.first_name;
    
    const welcomeMessage = `
Привет, ${firstName}! Добро пожаловать в Octagon Bot!

Доступные команды:
/start - Начать диалог с ботом
/help - Получить справку по командам
/site - Получить ссылку на сайт Октагона
/creator - Узнать о создателе бота

Выберите команду, чтобы продолжить
    `;
    
    bot.sendMessage(chatId, welcomeMessage);
    console.log(`👤 ${firstName} использовал команду /start`);
});

// Команда /help
bot.onText(/\/help/, (msg) => {
    const chatId = msg.chat.id;
    
    const helpMessage = `
**Список команд Octagon Bot:**

1. /start
   • Начинает диалог с ботом
   • Показывает приветственное сообщение и список доступных команд

2. /help
   • Показывает этот список команд с подробным описанием каждой команды
   • Помогает пользователю понять, что умеет бот

3. /site
   • Отправляет ссылку на официальный сайт Octagon
   • Пользователь может перейти и узнать больше о компании

4. /creator
   • Показывает информацию о разработчике бота
   • Включает ФИО создателя и контактные данные

Для использования просто введите нужную команду в чат!
    `;
    
    bot.sendMessage(chatId, helpMessage, { parse_mode: 'Markdown' });
    console.log(`📋 Кто-то запросил помощь`);
});

// Команда /site
bot.onText(/\/site/, (msg) => {
    const chatId = msg.chat.id;
    
    const siteMessage = `
**Официальный сайт Octagon:**

${OCTAGON_SITE}

Здесь вы можете:
• Узнать о компании Octagon
• Ознакомиться с проектами
• Связаться с командой
• Узнать о карьерных возможностях

Нажмите на ссылку выше, чтобы перейти на сайт!
    `;
    
    bot.sendMessage(chatId, siteMessage, { parse_mode: 'Markdown' });
    console.log(`Кто-то запросил ссылку на сайт`);
});

// Команда /creator
bot.onText(/\/creator/, (msg) => {
    const chatId = msg.chat.id;
    
    const creatorMessage = `
**Создатель бота:**

**ФИО:** ${CREATOR_NAME}

**Контакты:**
• GitHub: ${GITHUB_LINK}
• Telegram: @kirill10508

**О проекте:**
Этот Telegram-бот был создан в рамках учебного задания для освоения работы с Node.js и Telegram Bot API.

**Цель проекта:**
• Научиться создавать Telegram-ботов
• Реализовать систему команд
• Интегрировать бота с внешними ресурсами
• Освоить работу с Git и GitHub

Если у вас есть вопросы или предложения — пишите!
    `;
    
    bot.sendMessage(chatId, creatorMessage, { parse_mode: 'Markdown' });
    console.log(`Кто-то запросил информацию о создателе`);
});

// Обработка обычных текстовых сообщений (не команд)
bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;
    
    // Игнорируем команды (начинаются с /)
    if (text && text.startsWith('/')) {
        return;
    }
    
    // Если это обычное сообщение
    if (text) {
        const response = `
Я понимаю только команды. 

Вот что я умею:
• /start - начать общение
• /help - получить помощь
• /site - получить ссылку на сайт
• /creator - узнать о создателе

Введите одну из этих команд, и я с радостью помогу!
        `;
        
        bot.sendMessage(chatId, response);
    }
});

// Обработка ошибок
bot.on('polling_error', (error) => {
    console.error('❌ Ошибка в работе бота:', error.message);
});

// Информация при запуске
console.log('\n========================================');
console.log('Octagon Bot Menu');
console.log('Бот запущен и готов к работе!');
console.log('Ссылка на бота: https://t.me/octagon_test10508_bot');
console.log('Доступные команды:');
console.log('   /start - Начало работы');
console.log('   /help  - Справка по командам');
console.log('   /site  - Ссылка на сайт');
console.log('   /creator - Информация о создателе');
console.log('========================================\n');
