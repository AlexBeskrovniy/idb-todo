# idb-todo

> Simple TODO list web application based on IndexedDB and Vanilla Web Components.  
> *Простое веб-приложение для управления задачами (TODO) на базе IndexedDB и нативных Web Components.*

---

## 🇬🇧 English

### Overview

**idb-todo** is a lightweight, zero-dependency client-side TODO application. It provides local offline persistence using the browser's native **IndexedDB** API, with a component architecture powered by standard **Web Components** (Custom Elements & HTML Templates). A minimal Node.js Express server is included to serve static assets.

### Features & Functionality Highlights

- 💾 **Local Offline Persistence**: All tasks are stored directly in the browser via the IndexedDB API (`idb-adapter.js`). No external database is required.
- 📅 **Date-based Task Grouping**: Tasks are automatically grouped and organized chronologically by their creation date.
- ✏️ **Inline Editing**: Task titles can be edited in place directly within the list item (`contenteditable`).
- ✅ **Completion Toggle**: Mark tasks as done or active with a single click, featuring completed visual styling.
- 🔢 **Live Task Counter**: Real-time tracking of the total number of tasks currently in the list.
- 🗑️ **Individual & Bulk Deletion**: Delete individual tasks or wipe all stored tasks using the "Clear all TODOs" action.
- ⚡ **Zero Frontend Frameworks**: Built entirely using native browser standards (HTML Templates, Custom Elements, ES Modules, and native CSS nesting).

### Tech Stack

#### Frontend
- **HTML5**: Native `<template>` tags for templating cards and date groups.
- **JavaScript (ES Modules)**: Custom Elements (`<todo-list>`, `<todo-card>`), async/await, and native ES module imports.
- **Storage**: Browser **IndexedDB** API with a custom promise-based adapter.
- **CSS**: Modern CSS with CSS custom properties (variables) and native CSS nesting (`.app { .header { ... } }`).
- **Typography**: Google Fonts ("Ubuntu").

#### Backend & Tooling
- **Runtime**: Node.js
- **Server**: Express 4
- **Language**: TypeScript 5
- **Development Tools**: `nodemon`, `ts-node`

### Project Structure

```text
idb-todo/
├── static/                 # Client-side static assets
│   ├── css/
│   │   └── style.css       # App styling (CSS nesting, dark theme)
│   ├── js/
│   │   ├── idb-adapter.js  # IndexedDB Promise wrapper
│   │   └── script.js       # Web Components (<todo-list>, <todo-card>)
│   └── index.html          # Main HTML document and templates
├── package.json            # Project metadata and dependencies
├── server.ts               # Express static file server
└── tsconfig.json           # TypeScript configuration
```

### Getting Started

#### Prerequisites
- Node.js (v18+ recommended)
- npm

#### Installation
```bash
git clone <repository-url>
cd idb-todo
npm install
```

#### Running the Development Server
```bash
npm run dev
```
The server will start at `http://localhost:4003`.

---

## 🇷🇺 Русский

### Обзор проекта

**idb-todo** — это легковесное клиентское веб-приложение для управления списком задач, работающее без сторонних фронтенд-фреймворков. Все данные сохраняются локально в браузере с помощью нативного API **IndexedDB**. Компонентная структура построена на стандартных **Web Components** (Custom Elements и HTML Templates). Для раздачи статических файлов используется минимальный сервер на Node.js и Express.

### Основные возможности

- 💾 **Локальное хранилище в браузере**: Данные задач сохраняются в базе данных IndexedDB (`idb-adapter.js`), приложение полноценно работает офлайн без внешнего бэкенда базы данных.
- 📅 **Группировка по датам**: Задачи автоматически сортируются и группируются по дате их создания.
- ✏️ **Редактирование по месту (Inline Editing)**: Текст любой задачи можно изменить прямо в карточке (`contenteditable`).
- ✅ **Отметка выполнения**: Переключение статуса задачи (выполнена / активна) в один клик с визуальным зачеркиванием.
- 🔢 **Динамический счетчик**: Отображение актуального общего количества задач в списке.
- 🗑️ **Удаление задач**: Удаление отдельных записей, а также кнопка полной очистки базы данных («Clear all TODOs»).
- ⚡ **Без внешних библиотек на клиенте**: Реализовано исключительно на веб-стандартах (HTML Templates, Custom Elements, ES-модули и нативная вложенность CSS).

### Стек технологий

#### Фронтенд
- **HTML5**: Использование тегов `<template>` для динамической генерации карточек и групп.
- **JavaScript (ES Modules)**: Нативные веб-компоненты (`<todo-list>`, `<todo-card>`), `async/await`, модульная архитектура.
- **Хранилище данных**: Browser **IndexedDB** с собственной оберткой на промисах.
- **CSS**: Нативные переменные (Custom Properties) и синтаксис нативной вложенности селекторов (CSS Nesting).
- **Шрифты**: Google Fonts ("Ubuntu").

#### Бэкенд и инструменты
- **Среда выполнения**: Node.js
- **Сервер**: Express 4
- **Язык**: TypeScript 5
- **Инструменты разработки**: `nodemon`, `ts-node`

### Структура проекта

```text
idb-todo/
├── static/                 # Статические файлы клиента
│   ├── css/
│   │   └── style.css       # Стили приложения (CSS nesting, темная тема)
│   ├── js/
│   │   ├── idb-adapter.js  # Промис-адаптер для IndexedDB
│   │   └── script.js       # Веб-компоненты (<todo-list>, <todo-card>)
│   └── index.html          # Главная HTML-страница и шаблоны
├── package.json            # Манифест проекта и зависимости
├── server.ts               # Express-сервер раздачи статики
└── tsconfig.json           # Конфигурация TypeScript
```

### Запуск и установка

#### Требования
- Node.js (рекомендуется v18+)
- npm

#### Установка зависимостей
```bash
npm install
```

#### Запуск в режиме разработки
```bash
npm run dev
```
Сервер будет доступен по адресу: `http://localhost:4003`.

---
