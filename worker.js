const Queue = require('bull');

const myQueue = new Queue('my-first-queue', 'redis://127.0.0.1:6379');

let completed = 0;

myQueue.process(async (job) => {
    completed++;
    console.log(`📦 [${completed}/100] Обработка: ${job.data.text}`);
    console.log(`   🕒 Время создания: ${new Date(job.data.timestamp).toLocaleTimeString()}`);
    
    // Симулируем работу (от 1 до 3 секунд)
    const delay = Math.floor(Math.random() * 2000) + 1000;
    await new Promise(resolve => setTimeout(resolve, delay));
    
    console.log(`   ✅ Задача #${job.data.id} выполнена (${delay/1000}с)\n`);
});

console.log('👂 Воркер запущен. Ожидаю 100 задач...');