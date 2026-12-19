import { Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#071124",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ color: "#ffffff", fontSize: 20, fontWeight: "600" }}>
        TEST OK
      </Text>
    </View>
  );
}
