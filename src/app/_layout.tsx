import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';
import AppTabs from '@/components/app-tabs';
import { LottieSplash } from '@/components/lottie-splash';
import { useFonts } from 'expo-font';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  const [loaded, error] = useFonts({
    'AgravePro': require('../../assets/fonts/AgravePro-VariableFont_wght.ttf'),
    'Federant': require('../../assets/fonts/Federant-Regular.ttf'),
    'Cormorant': require('../../assets/fonts/Cormorant-VariableFont_wght.ttf'),
    'Comorant-italic': require('../../assets/fonts/Cormorant-Italic-VariableFont_wght.ttf')
  });

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <LottieSplash />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </ThemeProvider>
  );
}
