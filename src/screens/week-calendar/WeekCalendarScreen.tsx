import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {RootStackParamsList} from "../../app/navigation/types";
import {FlatList, Pressable, StyleSheet, Text, View} from "react-native";
import {useMemo, useState} from "react";
import {getWeekDay, WeekDayItem} from "../../shared/lib/date/getWeekDays";
import {mockEvents} from "../../shared/entities/event/model/mock";
import {isSameDay} from "../../shared/lib/date/isSameDay";
import {CalendarEvent} from "../../shared/entities/event/model/types";

type WeekCalendarScreenProps = NativeStackScreenProps<RootStackParamsList, 'WeekCalendar'>;

export function WeekCalendarScreen({ navigation }: WeekCalendarScreenProps) {
    const weekDays = useMemo(() => getWeekDay(new Date()), []);
    const [selectedDate, setSelectedDate] = useState<string>(weekDays[0].fullDate)

    const eventsForSelectedDay = useMemo(() => {
        return mockEvents.filter(event => isSameDay(event.date, selectedDate))
    }, [selectedDate]);

    const handleOpenCreateEventScreen = () => {
        navigation.navigate('CreateEvent');
    }

    const handleSelectDay = (date: string) => {
        setSelectedDate(date);
    }

    const renderWeekDay = ({ item }: { item: WeekDayItem}) => {
        const isSelected = item.fullDate === selectedDate;

        return (
            <Pressable
                style={[styles.dayCard, isSelected && styles.dayCardSelected]}
                onPress={() => handleSelectDay(item.fullDate)}
            >
                <Text style={[styles.dayLabel, isSelected && styles.dayCardSelected]}>
                    {item.dayLabel}
                </Text>
                <Text style={[styles.dayNumber, isSelected && styles.dayCardSelected]}>
                    {item.dayNumber}
                </Text>
            </Pressable>
        )
    }

    const renderEventItem = ({ item }: {item: CalendarEvent}) => {
        return  (
            <View style={styles.eventCard}>
                <View style={styles.eventHeaderRow}>
                    <Text style={styles.eventTime}>{item.time}</Text>

                    {item.completed && (
                        <Text style={styles.completedBadge}>Выполнено</Text>
                    )}
                </View>

                <Text style={styles.eventTime}>{item.title}</Text>

                {item.note && (<Text style={styles.eventNote}>{item.note}</Text>)}
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>В Ритме</Text>
            <Text style={styles.subTitle}>Твой недельный планировщик</Text>

            <FlatList
                data={weekDays}
                keyExtractor={item => item.fullDate}
                renderItem={renderWeekDay}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.weekListContent}
                style={styles.weekList}
            />

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>События на день</Text>

                <Pressable style={styles.addButton} onPress={handleOpenCreateEventScreen}>
                    <Text style={styles.addButtonText}>Добавить</Text>
                </Pressable>
            </View>

            {eventsForSelectedDay.length === 0 && (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyStateText}>На этот день событий нет</Text>
                    <Text style={styles.emptyStateText}>Нажми на кнопку "Добавить", чтобы создать новое событие</Text>
                </View>
            )}
            {eventsForSelectedDay.length != 0 && (
                <FlatList
                    data={eventsForSelectedDay}
                    keyExtractor={item => item.id}
                    renderItem={renderEventItem}
                    contentContainerStyle={styles.eventsListContent}
                    showsHorizontalScrollIndicator={false}
                />
            )}

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 16,
        justifyContent: "center",
        backgroundColor: '#FFFFFF',
    },
    title: {
        fontSize: 32,
        fontWeight: "700",
        textAlign: "center",
        marginBottom: 8,
        color: "#111111",
    },
    subTitle: {
        fontSize: 16,
        color: '#666666',
        marginTop: 6,
        paddingHorizontal: 16,
    },
    weekList: {
        marginTop: 24,
    },
    weekListContent: {
        paddingHorizontal: 16,
        gap: 12,
    },
    dayCard: {
        width: 72,
        paddingVertical: 14,
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    dayCardSelected: {
        backgroundColor: '#2F80ED',
        borderColor: '#2F80ED',
    },
    dayLabel: {
        fontSize: 14,
        color: '#666666',
        marginBottom: 6,
    },
    dayLabelSelected: {
        color: '#FFFFFF',
    },
    dayNumber: {
        fontSize: 20,
        fontWeight: '700',
        color: '#111111',
    },
    dayNumberSelected: {
        color: '#FFFFFF',
    },
    sectionHeader: {
        marginTop: 28,
        marginBottom: 16,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#111111',
    },
    addButton: {
        backgroundColor: '#2F80ED',
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 12,
    },
    addButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    emptyState: {
        marginHorizontal: 16,
        marginTop: 8,
        padding: 20,
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
    },
    emptyStateTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111111',
        marginBottom: 8,
    },
    emptyStateText: {
        fontSize: 15,
        color: '#666666',
        lineHeight: 22,
    },
    eventsListContent: {
        paddingHorizontal: 16,
        paddingBottom: 24,
        gap: 12,
    },
    eventCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
    },
    eventHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    eventTime: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2F80ED',
    },
    completedBadge: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1F7A1F',
    },
    eventTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111111',
        marginTop: 10,
    },
    eventNote: {
        fontSize: 14,
        color: '#666666',
        marginTop: 8,
        lineHeight: 20,
    },
})