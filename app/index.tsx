import { StyleSheet, Text, View } from "react-native";

export default function ModalScreen() {
  return (
    <View>
      <Text className="text-2xl text-blue-500">Modal55</Text>
      <Text style={styles.white}>ModalStyle</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  white: {
    color: "white",
  },
});
