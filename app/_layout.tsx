import {Stack} from "expo-router";
import {useEffect} from "react";
import {PaperProvider} from "react-native-paper";
import {useEntryStore} from "../lib/store";
import {useAppTheme} from "../lib/theme";

export default function RootLayout() {
  const hydrate = useEntryStore((s) => s.hydrate);
  const theme = useAppTheme();
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <PaperProvider theme={theme}>
      <Stack
        screenOptions={{
          contentStyle: {backgroundColor: theme.colors.background}, // ★ここ
          headerStyle: {backgroundColor: theme.colors.surface},
          headerTitleStyle: {color: theme.colors.onSurface},
          headerTintColor: theme.colors.onSurface,
        }}>
        <Stack.Screen name="(tabs)" options={{headerShown: false}} />
        <Stack.Screen name="new" options={{title: "新規作成"}} />
        <Stack.Screen name="detail/[id]" options={{title: "詳細"}} />
      </Stack>
    </PaperProvider>
  );
}
