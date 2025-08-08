import {format} from "date-fns";
import {useRouter} from "expo-router";
import {useState} from "react";
import {KeyboardAvoidingView, Platform, ScrollView, View} from "react-native";
import {Banner, Button, Chip, TextInput} from "react-native-paper";
import {useEntryStore} from "../lib/store";
import {TEMPLATE_SECTIONS} from "../lib/templates";
import {useAppTheme} from "../lib/theme";
import type {TemplateKey} from "../lib/types";

const TEMPLATE_OPTIONS: TemplateKey[] = ["KPT", "YWT", "自由記述"];

export default function NewEntry() {
  const router = useRouter();
  const add = useEntryStore((s) => s.add);

  const [template, setTemplate] = useState<TemplateKey>("KPT");
  const [date] = useState(format(new Date(), "yyyy-MM-dd"));
  const [values, setValues] = useState<Record<string, string>>({});

  const sections = TEMPLATE_SECTIONS[template];
  const theme = useAppTheme();

  const save = async () => {
    const entry = add(template, date);
    entry.sections = entry.sections.map((sec) => ({
      ...sec,
      value: values[sec.key] ?? "",
    }));
    await useEntryStore.getState().update(entry);
    router.replace(`/detail/${entry.id}` as const);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ios: "padding", android: undefined})}
      style={{flex: 1}}>
      <ScrollView contentContainerStyle={{gap: 12, padding: 16}}>
        <Banner visible icon="calendar">{`日付：${date}`}</Banner>

        <View style={{flexDirection: "row", gap: 8}}>
          {TEMPLATE_OPTIONS.map((t) => (
            <Chip
              key={t}
              selected={template === t}
              onPress={() => setTemplate(t)}
              compact
              style={{marginRight: 6}}>
              {t}
            </Chip>
          ))}
        </View>

        {sections.map((sec) => (
          <TextInput
            key={sec.key}
            mode="outlined"
            label={sec.label}
            placeholder={`${sec.label} を入力`}
            multiline
            numberOfLines={5}
            value={values[sec.key] ?? ""}
            onChangeText={(txt) => setValues((v) => ({...v, [sec.key]: txt}))}
            theme={{
              colors: {
                background: theme.colors.surfaceVariant,
                onSurfaceVariant: theme.colors.onSurface,
                outline: theme.colors.outline,
              },
            }}
          />
        ))}

        <Button mode="contained" onPress={save} style={{marginTop: 8}}>
          保存
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
