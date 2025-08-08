import {useLocalSearchParams, useRouter} from "expo-router";
import {useMemo, useState} from "react";
import {ScrollView, View} from "react-native";
import {Button, Card, Text, TextInput} from "react-native-paper";
import {useEntryStore} from "../../lib/store";
import {useAppTheme} from "../../lib/theme";

export default function Detail() {
  const {id} = useLocalSearchParams<{id: string}>();
  const router = useRouter();
  const {entries, update, remove} = useEntryStore();
  const entry = useMemo(() => entries.find((e) => e.id === id), [entries, id]);
  const [local, setLocal] = useState(entry);
  const theme = useAppTheme();

  if (!entry || !local)
    return (
      <View style={{flex: 1, padding: 16}}>
        <Text>見つかりませんでした</Text>
      </View>
    );

  const save = async () => {
    await update(local);
  };
  const del = async () => {
    await remove(local.id);
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={{padding: 16, gap: 12}}>
      <Card>
        <Card.Title title={`${local.template}（${local.date}）`} />
        <Card.Content>
          {local.sections.map((s, i) => (
            <View key={s.key} style={{marginBottom: 12}}>
              <Text variant="titleSmall" style={{marginBottom: 6}}>
                {s.label}
              </Text>
              <TextInput
                mode="outlined"
                multiline
                value={local.sections[i].value ?? ""}
                onChangeText={(txt) => {
                  const draft = {...local};
                  draft.sections = draft.sections.map((sec) =>
                    sec.key === s.key ? {...sec, value: txt} : sec
                  );
                  setLocal(draft);
                }}
                theme={{
                  colors: {
                    background: theme.colors.surfaceVariant,
                    onSurfaceVariant: theme.colors.onSurface,
                    outline: theme.colors.outline,
                  },
                }}
              />
            </View>
          ))}
        </Card.Content>
      </Card>

      <Button mode="contained" onPress={save}>
        更新
      </Button>
      <Button
        mode="contained-tonal"
        textColor="white"
        buttonColor="#ef4444"
        onPress={del}>
        削除
      </Button>
    </ScrollView>
  );
}
