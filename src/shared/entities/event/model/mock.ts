import type { CalendarEvent } from './types';

export const mockEvents: CalendarEvent[] = [
    {
        id: '1',
        title: 'Изучить React Native navigation',
        note: 'Разобрать stack navigation и типизацию экранов',
        date: '2026-04-02',
        time: '10:00',
        completed: false,
    },
    {
        id: '2',
        title: 'Тренировка',
        note: 'Небольшая вечерняя тренировка',
        date: '2026-04-02',
        time: '19:00',
        completed: false,
    },
    {
        id: '3',
        title: 'Прочитать про Expo Notifications',
        date: '2026-04-03',
        time: '12:30',
        completed: false,
    },
    {
        id: '4',
        title: 'Созвон',
        note: 'Обсудить идеи по приложению',
        date: '2026-04-05',
        time: '16:00',
        completed: true,
    },
];