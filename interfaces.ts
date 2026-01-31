// interfaces.ts

// Что такое "Пост" в нашей системе?
export interface ContentItem {
    title: string;
    url: string;
    sourceType: 'tiktok' | 'youtube' | 'mock';
}

// Правило для всех будущих грабберов (TikTok, Insta, etc.)
// Любой класс, который назовет себя "Источником", ОБЯЗАН иметь метод fetchNew()
export interface IContentSource {
    fetchNew(): Promise<ContentItem | null>;
}