import {RootStackParamsList} from "./types";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {WeekCalendarScreen} from "../../screens/week-calendar/WeekCalendarScreen";
import {CreateEventScreen} from "../../screens/create-event/CreateEventScreen";

const Stack = createNativeStackNavigator<RootStackParamsList>();

export function AppNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerTitleAlign: 'center' }} >
            <Stack.Screen
                name='WeekCalendar'
                component={WeekCalendarScreen}
                options={{ title: 'В Ритме' }}
            />
            <Stack.Screen
                name='CreateEvent'
                component={CreateEventScreen}
                options={{ title: 'Новое событие' }}
            />
        </Stack.Navigator>
    )
}