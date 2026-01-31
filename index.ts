// index.ts
import { TelegramPublisher } from './TelegramPublisher.js';
import { MockSource } from './MockSource.js';
import { YouTubeSource } from './YouTubeSource.js';

const TOKEN = process.env.BOT_TOKEN || 'СЮДА_ВСТАВЬ_ТОКЕН'; // Убедись, что тут твой токен 8363...!
const CHANNEL = '@yapochi_lab_test'; // Или ID твоего канала

// Настройки времени
const CHECK_INTERVAL_SEC = 10; // Раз в 10 секунд (для теста)

async function start() {
    console.log('🚀 Бот запущен в автоматическом режиме!');
    console.log(`⏱ Проверка контента каждые ${CHECK_INTERVAL_SEC} секунд...\n`);

    const telegram = new TelegramPublisher(TOKEN, CHANNEL);
    const source = new YouTubeSource();

    // Эта функция — один рабочий цикл
const runCycle = async () => {
        try {
            console.log(`\n⏰ Время проверки: ${new Date().toLocaleTimeString()}`);
            
            // 1. Ищем
            const post = await source.fetchNew();
            
            // 👇 ВАЖНАЯ ПРОВЕРКА: Если post === null, то выходим
            if (!post) {
                console.log('💤 Новых видео пока нет.');
                return; 
            }

            // 2. Если дошли сюда — значит новость есть!
            console.log(`🔥 Найдено: ${post.title}`);
            
            const message = `${post.title}\n\n👉 Ссылка: ${post.url}`;
            await telegram.postMessage(message);

        } catch (err) {
            console.error('💥 Ошибка в цикле:', err);
        }
    };

    // 1. Запускаем сразу первый раз (чтобы не ждать 10 сек)
    await runCycle();

    // 2. Ставим таймер (Бесконечный цикл)
    setInterval(() => {
        runCycle();
    }, CHECK_INTERVAL_SEC * 1000); // Переводим секунды в миллисекунды
}

start();