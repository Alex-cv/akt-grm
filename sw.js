const CACHE_NAME = 'akt-grm-v1';
const FILES_TO_CACHE = [
    './',
    './index.html',
    './manifest.json',
    './icon-192.png',
    './libs/xlsx.full.min.js',
    './libs/jszip.min.js',
    './libs/FileSaver.min.js',
    './libs/html2pdf.bundle.min.js'
];

// Завантажуємо все в пам'ять телефону
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(FILES_TO_CACHE);
        })
    );
});

// Видаляємо старий кеш, якщо буде оновлення
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keyList) => {
            return Promise.all(keyList.map((key) => {
                if (key !== CACHE_NAME) return caches.delete(key);
            }));
        })
    );
});

// Коли немає інтернету - віддаємо файли з пам'яті
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});