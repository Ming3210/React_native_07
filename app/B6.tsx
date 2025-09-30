import React, { createContext, useContext } from 'react';
import { Text, View } from 'react-native';

export default function B6() {
  const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} });

  const theme = useContext(ThemeContext);
  return (
    <View>
      <Text>B6</Text>
      {/* Switch */}
      <View>
        <Text>Theme Switcher</Text>
        <View>
          <Text>{theme.theme}</Text>
        </View>
      </View>
    </View>
  );
}
