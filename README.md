# <img src="images/queue.svg" width="32"> Очереди на Bull + Redis

Проект демонстрирует работу очередей с использованием Bull и Redis.

[![Node.js](https://img.shields.io/badge/Node.js-18-green)](#)
[![Bull](https://img.shields.io/badge/Bull-4.x-blue)](#)
[![Redis](https://img.shields.io/badge/Redis-7.x-red)](#)
[![Docker](https://img.shields.io/badge/Docker-✓-blue)](#)
[![License](https://img.shields.io/badge/license-MIT-blue)](#)

## <img src="images/features.svg" width="24"> Что делает этот проект

- <img src="images/queue.svg" width="20"> Отправляет 100 задач в очередь
- <img src="images/queue.svg" width="20"> Воркер обрабатывает их по одной
- <img src="images/queue.svg" width="20"> Каждая задача симулирует работу (1–3 секунды)
- <img src="images/queue.svg" width="20"> Ведётся логирование выполнения

## <img src="images/start.svg" width="24"> Как запустить

1. Убедись, что Redis запущен:
    ```bash
    docker run -d --name redis-stack -p 6379:6379 redis/redis-stack:latest
    ```
2. Установи зависимости:
    ```bash
    npm install
    ```
3. Запусти воркер (в первом терминале):
    ```bash
    npm run worker
    ```
4. Запусти продюсера (во втором терминале):
    ```bash
    npm run producer
    ```

## <img src="images/tech.svg" width="24" align="vertical-align: middle"> Технологии

- <img src="images/node.svg" width="24" align="middle"> Node.js
- <img src="images/queue.svg" width="24" align="middle"> Bull
- <img src="images/queue.svg" width="24" align="middle"> Redis
- <img src="images/docker.svg" width="24" align="middle"> Docker

## <img src="images/github.svg" width="24"> GitHub
[Перейти в репозиторий](https://github.com/xVOLKx/bull-redis-test)

## <img src="images/license.svg" width="28"> Лицензия

MIT © [xVOLKx](https://github.com/xVOLKx)