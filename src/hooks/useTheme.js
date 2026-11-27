import { useAppDispatch, useAppSelector } from '../store';
import { toggleTheme, setTheme } from '../store/slices/themeSlice';
import { getThemeColors } from '../config/theme';

export const useTheme = () => {
  const dispatch = useAppDispatch();
  const isDark = useAppSelector((state) => state.theme?.isDark ?? false);
  const colors = getThemeColors(isDark);

  return {
    isDark,
    colors,
    toggleTheme: () => dispatch(toggleTheme()),
    setTheme: (val) => dispatch(setTheme(val)),
  };
};
