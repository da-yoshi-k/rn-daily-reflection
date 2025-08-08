import {Tabs} from "expo-router";
import {useTheme} from "react-native-paper";
export default function TabsLayout() {
  const theme = useTheme();
  return (
    <Tabs
      screenOptions={{
        sceneStyle: {backgroundColor: theme.colors.background}, // ★ここ
        tabBarStyle: {backgroundColor: theme.colors.surface},
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.onSurface,
      }}>
      <Tabs.Screen name="index" options={{title: "一覧"}} />
      <Tabs.Screen name="explore" options={{title: "統計"}} />
    </Tabs>
  );
}
