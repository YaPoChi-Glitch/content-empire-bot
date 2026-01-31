// YouTubeSource.ts
import Parser from 'rss-parser';
import { HttpsProxyAgent } from 'https-proxy-agent'; // 👈 Импортируем агента
import { IContentSource, ContentItem } from './interfaces.js';

export class YouTubeSource implements IContentSource {
    // 👇 НАСТРОЙКА V2Ray
    // Мы говорим парсеру: "Иди через локальный порт 10808"
    // (Это порт из твоего скриншота v2rayN)
    private proxyAgent = new HttpsProxyAgent('http://127.0.0.1:10808');

    private parser = new Parser({
        requestOptions: {
            agent: this.proxyAgent // 👈 Подключаем агента сюда
        },
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
    });

    // ID канала (MKBHD для теста, так как у него точно есть видео)
    private channelId = 'UCBJycsmduvYEL83R_U4JriQ'; 
    
    private lastVideoUrl: string | null = null;

    async fetchNew(): Promise<ContentItem | null> {
        try {
            console.log(`📡 [Proxy] Стучимся в YouTube через V2Ray...`);

            const targetId = this.channelId;
            const feed = await this.parser.parseURL(`https://www.youtube.com/feeds/videos.xml?channel_id=${targetId}`);
            
            if (!feed.items || feed.items.length === 0) return null;

            const latestVideo = feed.items[0];

            if (this.lastVideoUrl === latestVideo.link) {
                return null; 
            }

            this.lastVideoUrl = latestVideo.link || null;

            return {
                title: latestVideo.title || 'Без названия',
                url: latestVideo.link || '',
                sourceType: 'youtube'
            };

        } catch (error: any) {
            // Если снова ECONNRESET — значит порт не тот или V2Ray выключен
            console.error('❌ Ошибка сети:', error.message);
            return null;
        }
    }
}