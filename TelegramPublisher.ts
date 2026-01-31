// TelegramPublisher.ts
import { Telegraf } from 'telegraf';

export class TelegramPublisher {
    private bot: Telegraf;
    private channelId: string;

    constructor(token: string, channelId: string) {
        this.bot = new Telegraf(token);
        this.channelId = channelId;
    }

    async postMessage(text: string): Promise<void> {
        try {
            await this.bot.telegram.sendMessage(this.channelId, text);
            console.log(`✅ [Telegram] Пост отправлен: "${text}"`);
        } catch (error) {
            console.error('❌ [Telegram] Ошибка отправки:', error);
        }
    }
}