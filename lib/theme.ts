import { useColorScheme } from 'react-native';
import { MD3DarkTheme, MD3LightTheme, configureFonts } from 'react-native-paper';

const fonts = configureFonts({ config: { fontFamily: 'System' } });

export const useAppTheme = () => {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const base = isDark ? MD3DarkTheme : MD3LightTheme;

  return {
    ...base,
    fonts,
    roundness: 6,
    colors: {
      ...base.colors,
      background: isDark ? '#121212' : '#f6f8fb',
      surface: isDark ? '#181a1b' : '#ffffff',
      surfaceVariant: isDark ? '#1f2123' : '#f0f2f5',
      primary: '#3b82f6',      // 明るめブルー
      secondary: '#0ea5e9',    // アクセント水色
      outline: isDark ? '#3a3a3a' : '#d1d5db',
      error: '#ef4444',
      onSurface: isDark ? '#e5e7eb' : '#111827',
      onPrimary: '#ffffff',
    },
  } as typeof MD3LightTheme;
};
