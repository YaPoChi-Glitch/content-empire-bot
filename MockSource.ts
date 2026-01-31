// MockSource.ts
import { IContentSource, ContentItem } from './interfaces.js';

export class MockSource implements IContentSource {
    // База фейковых новостей
    private fakeDatabase = [
        { title: '🔥 Samsung Galaxy S25 Ultra уничтожил iPhone 16 в тесте камер', url: 'https://youtube.com/shorts/test1' },
        { title: '🤖 ИИ научился писать код за людей: Программисты больше не нужны?', url: 'https://youtube.com/shorts/test2' },
        { title: '💰 Биткоин пробил потолок в $100k! Аналитики в шоке', url: 'https://tiktok.com/@crypto_king/video/123' },
        { title: '🚗 Tesla выпустила летающий автомобиль (Concept)', url: 'https://youtube.com/watch?v=fly_tesla' },
        { title: '👀 Павел Дуров показал новый офис Telegram в Дубае', url: 'https://t.me/durov/123' }
    ];

    async fetchNew(): Promise<ContentItem> {
        console.log('🔍 [Mock] Сканирую интернет...');
        
        // Имитируем задержку сети (500 мс)
        await new Promise(resolve => setTimeout(resolve, 500));

        // Выбираем случайную новость из массива
        const randomNews = this.fakeDatabase[Math.floor(Math.random() * this.fakeDatabase.length)];

        return {
            title: randomNews.title,
            url: randomNews.url,
            sourceType: 'mock'
        };
    }
}