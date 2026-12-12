import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#0b0350",
              tabBarInactiveTintColor: "#94A3B8",
              headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Job Applications",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "checkbox" : "checkbox-outline"}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="form"
        options={{
          title: "Application Form",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "list" : "list-outline"} size={size} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabLayout;