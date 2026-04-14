import { useEffect } from "react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

// This prevents the splash screen from hiding automatically while the app loads
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    // We can manually hide it after a delay or when assets are loaded
    const prepare = async () => {
      try {
        // Just as an example, wait 2 seconds so you can actually see your work!
        await new Promise((resolve) => setTimeout(resolve, 2000));
      } catch (e) {
        console.warn(e);
      } finally {
        // Hide the splash screen
        await SplashScreen.hideAsync();
      }
    };

    prepare();
  }, []);

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}
