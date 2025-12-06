import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type RootStackParamList = {
  Main: undefined;
  Chat: { name: string } | undefined;
};

type TabsParamList = {
  Camera: undefined;
  Chats: undefined;
  Status: undefined;
  Calls: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createMaterialTopTabNavigator<TabsParamList>();

function CameraScreen() {
  return (
    <SafeAreaView style={styles.chatScreen}>
      <View style={styles.chatHeader}>
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.chatName}>Camera</Text>
          <Text style={styles.chatStatus}>online</Text>
        </View>
      </View>

      <View style={styles.messagesArea}>
        <Text style={styles.hint}>Camera placeholder</Text>
      </View>

      <View style={styles.inputBar}>
        <Text style={{ color: "#555" }}>Type a message...</Text>
      </View>
    </SafeAreaView>
  );
}
function ChatsScreen() {
  return (
    <SafeAreaView style={styles.centered}>
      <Text>Chats Screen</Text>
    </SafeAreaView>
  );
}

function StatusScreen() {
  return (
    <SafeAreaView style={styles.centered}>
      <Text>Status Screen</Text>
    </SafeAreaView>
  );
}

function CallsScreen() {
  return (
    <SafeAreaView style={styles.centered}>
      <Text>Calls Screen</Text>
    </SafeAreaView>
  );
}

function ChatScreen() {
  return (
    <SafeAreaView style={styles.centered}>
      <Text>Single Chat Screen</Text>
    </SafeAreaView>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Chats"
      screenOptions={{
        tabBarIndicatorStyle: { backgroundColor: "#ffffffff" },
        tabBarStyle: { backgroundColor: "#0c7e70ff" },
        tabBarActiveTintColor: "#ffffffff",
        tabBarInactiveTintColor: "#cfeee",
        tabBarLabelStyle: { fontWeight: "700" },
      }}
    >
      <Tab.Screen name="Camera" component={CameraScreen} />
      <Tab.Screen name="Chats" component={ChatsScreen} />
      <Tab.Screen name="Status" component={StatusScreen} />
      <Tab.Screen name="Calls" component={CallsScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigation() {
  return (
    <>
      <StatusBar backgroundColor="#1e2525ff" barStyle="light-content" />

      <Stack.Navigator
        initialRouteName="Main"
        screenOptions={{
          headerStyle: { backgroundColor: "#075E54" },
          headerTintColor: "#000000ff",
        }}
      >
        <Stack.Screen
          name="Main"
          component={MainTabs}
          options={{ headerTitle: "WhatsApp" }}
        />
        <Stack.Screen
          name="Chat"
          component={ChatScreen}
          options={{ title: "Chat" }}
        />
      </Stack.Navigator>

      <View pointerEvents="box-none" style={styles.fabWrap}>
        <TouchableOpacity style={styles.fab} activeOpacity={0.8}>
          <Text style={styles.fabPlus}>✚</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  hint: { color: "#777" },
  listContainer: { flex: 1, backgroundColor: "#fff" },
  chatRow: {
    flexDirection: "row",
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    alignItems: "center",
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#ddd",
    marginRight: 12,
  },
  avatarSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ddd",
  },
  chatMeta: { flex: 1 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between" },
  chatName: { fontWeight: "700", fontSize: 16 },
  time: { fontSize: 12, color: "#888" },
  chatPreview: { color: "#666", marginTop: 4 },
  chatScreen: { flex: 1, backgroundColor: "#fff" },
  chatHeader: {
    flexDirection: "row",
    padding: 12,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  chatStatus: { color: "#2bbbad" },
  messagesArea: { flex: 1, justifyContent: "center", alignItems: "center" },
  inputBar: {
    height: 56,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  fabWrap: { position: "absolute", right: 16, bottom: 24 },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#25D366",
    justifyContent: "center",
    alignItems: "center",
  },
  fabPlus: { fontSize: 28, color: "#fff", fontWeight: "700" },
});
