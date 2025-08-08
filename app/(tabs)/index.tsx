import {useRouter} from "expo-router";
import {FlatList, View} from "react-native";
import {Card, Divider, FAB, Text, useTheme} from "react-native-paper";
import {useEntryStore} from "../../lib/store";

export default function Home() {
  const router = useRouter();
  const entries = useEntryStore((s) => s.entries);
  const theme = useTheme();

  return (
    <View
      style={{flex: 1, padding: 12, backgroundColor: theme.colors.background}}>
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <Divider style={{opacity: 0.2}} />}
        renderItem={({item}) => (
          <Card
            mode="elevated"
            style={{marginVertical: 6}}
            onPress={() =>
              router.push({pathname: "/detail/[id]", params: {id: item.id}})
            }>
            <Card.Title title={`${item.template}（${item.date}）`} />
            <Card.Content>
              <Text variant="bodyMedium" style={{opacity: 0.8}}>
                {item.sections.map((s) => s.value?.trim()).filter(Boolean)[0] ??
                  "（未入力）"}
              </Text>
            </Card.Content>
          </Card>
        )}
      />

      <FAB
        icon="plus"
        onPress={() => router.push("/new" as const)}
        style={{position: "absolute", right: 16, bottom: 24}}
      />
    </View>
  );
}
