import {StyleSheet, Text, View} from "react-native";

export function CreateEventScreen () {

    return (
        <View style={styles.container}>
            <Text style={styles.title}>В Ритме</Text>
            <Text style={styles.subTitle}>Твой недельный планировщик</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 24,
        backgroundColor: '#FFFFFF',
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        marginBottom: 12,
        color: "#111111",
    },
    subTitle: {
        fontSize: 16,
        color: "#666666",
    }
})