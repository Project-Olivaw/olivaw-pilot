import { Geist_400Regular, Geist_500Medium, Geist_600SemiBold, useFonts as useGeist } from '@expo-google-fonts/geist';
import { GeistMono_500Medium, useFonts as useGeistMono } from '@expo-google-fonts/geist-mono';

/** Loads the families named in `theme.fonts`. */
export function useAppFonts(): [boolean, Error | null] {
  const [a, ea] = useGeist({ Geist_400Regular, Geist_500Medium, Geist_600SemiBold });
  const [b, eb] = useGeistMono({ GeistMono_500Medium });
  return [a && b, ea ?? eb ?? null];
}
