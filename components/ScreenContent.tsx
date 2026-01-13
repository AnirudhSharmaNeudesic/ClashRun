import React from 'react';
import { View } from 'react-native';

export const ScreenContent = ({ children }: { children: React.ReactNode }) => {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {children}
    </View>
  );
};
