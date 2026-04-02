import {addDays, format, startOfWeek} from "date-fns";

export type WeekDayItem = {
    fullDate: string;
    dayLabel: string;
    dayNumber: string;
}

export function getWeekDay(currentDate: Date): WeekDayItem[] {
    const startDate = startOfWeek(currentDate, { weekStartsOn: 1 })

    return Array.from({ length: 7 }, (_, index) => {
        const date = addDays(startDate, index);

        return {
            fullDate: format(date, 'yyyy-MM-dd'),
            dayLabel: format(date, 'EE'),
            dayNumber: format(date, 'd')
        }
    })
}