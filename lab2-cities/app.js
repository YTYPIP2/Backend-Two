const express = require('express');
const app = express();
const port = 3000;

// Парсинг JSON из тела запроса
app.use(express.json());

// Логирование запросов
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Массив с данными в памяти
let cities = [
    { id: 1, name: 'Москва', population: 13000000 },
    { id: 2, name: 'Санкт-Петербург', population: 5600000 }
];

// Счетчик для новых ID
let nextId = 3;


// Получить все города
app.get('/cities', (req, res) => {
    res.json({
        count: cities.length,
        cities: cities
    });
});

// Получить город по ID
app.get('/cities/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const city = cities.find(c => c.id === id);

    if (!city) {
        return res.status(404).json({ error: 'Город не найден' });
    }

    res.json(city);
});

// Создать новый город
app.post('/cities', (req, res) => {
    const { name, population } = req.body;

    if (!name || population === undefined) {
        return res.status(400).json({ error: 'Поля name и population обязательны' });
    }

    const newCity = {
        id: nextId++,
        name: name,
        population: population
    };

    cities.push(newCity);
    res.status(201).json(newCity);
});

// Обновить город
app.put('/cities/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = cities.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Город не найден' });
    }

    const { name, population } = req.body;

    cities[index] = {
        id: id,
        name: name || cities[index].name, 
        population: population !== undefined ? population : cities[index].population
    };

    res.json(cities[index]);
});

// Удалить город
app.delete('/cities/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = cities.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Город не найден' });
    }

    const deletedCity = cities.splice(index, 1)[0];

    res.json({
        message: 'Город удалён',
        deleted: deletedCity
    });
});

// Обработка неверного маршрута (404)
app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

// Запуск сервера
app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});