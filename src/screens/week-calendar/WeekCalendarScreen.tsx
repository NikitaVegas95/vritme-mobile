import {NativeStackScreenProps} from "@react-navigation/native-stack";
import {RootStackParamsList} from "../../app/navigation/types";
import {Pressable, StyleSheet, Text, View} from "react-native";

type WeekCalendarScreenProps = NativeStackScreenProps<RootStackParamsList, 'WeekCalendar'>;

export function WeekCalendarScreen({ navigation }: WeekCalendarScreenProps) {
    const handleOpenCreateEventScreen = () => {
        navigation.navigate('CreateEvent');
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>В Ритме</Text>
            <Text style={styles.subTitle}>Твой недельный планировщик</Text>
            <Pressable style={styles.botton} onPress={handleOpenCreateEventScreen}>
                <Text style={styles.bottonText}>Создать событие</Text>
            </Pressable>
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
        textAlign: "center",
        marginBottom: 32,
        color: "#666666",
    },
    botton: {
        backgroundColor: "#2F80ED",
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: "center",
    },
    bottonText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#FFFFFF",
    }
})