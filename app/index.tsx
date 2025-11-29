import { Button, Text, View } from "react-native";

export default function Index() {
  const blockJs = () => {};

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Welcome To Facebook</Text>
      <Button title="Sign Up" onPress={blockJs} />
    </View>
  );
}
