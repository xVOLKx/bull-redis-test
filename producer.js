const Queue = require('bull');

const myQueue = new Queue('my-first-queue', 'redis://127.0.0.1:6379');

async function addJobs() {
    console.log('📤 Отправляю 100 задач в очередь...\n');

    const tasks = [
        'Отправить приветственное письмо новому пользователю',
        'Собрать данные с сайта за сегодня',
        'Сгенерировать еженедельный отчёт',
        'Обновить кеш товаров в интернет-магазине',
        'Проверить статус всех заказов',
        'Отправить напоминание о брошенной корзине',
        'Обновить цены в каталоге',
        'Сгенерировать sitemap.xml',
        'Проверить наличие товаров у поставщиков',
        'Отправить отчёт по продажам менеджеру'
    ];

    for (let i = 0; i < 100; i++) {
        const task = tasks[i % tasks.length];
        await myQueue.add({
            id: i + 1,
            text: `${task} (задача #${i + 1})`,
            timestamp: new Date().toISOString()
        });
        if ((i + 1) % 10 === 0) {
            console.log(`📦 Добавлено ${i + 1} задач...`);
        }
    }

    console.log('\n✅ Все 100 задач отправлены в очередь!');
    process.exit(0);
}

addJobs();