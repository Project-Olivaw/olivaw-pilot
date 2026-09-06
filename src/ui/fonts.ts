import {
  JetBrainsMono_500Medium,
  useFonts as useJetBrains,
} from '@expo-google-fonts/jetbrains-mono';
import {
  SpaceGrotesk_400Regular,
  SpaceGrotesk_500Medium,
  SpaceGrotesk_700Bold,
  useFonts as useSpaceGrotesk,
} from '@expo-google-fonts/space-grotesk';

/** Loads the families named in `theme.fonts`. */
export function useAppFonts(): [boolean, Error | null] {
  const [a, ea] = useSpaceGrotesk({ SpaceGrotesk_400Regular, SpaceGrotesk_500Medium, SpaceGrotesk_700Bold });
  const [b, eb] = useJetBrains({ JetBrainsMono_500Medium });
  return [a && b, ea ?? eb ?? null];
}
