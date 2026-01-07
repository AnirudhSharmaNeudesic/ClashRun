import React from 'react';
import { View } from 'react-native';
import { LandingPage } from '../screens/landingPage';

type ScreenContentProps = {
  children?: React.ReactNode;
  title?: string;
  path?: string;
};

export const ScreenContent = ({ children }: ScreenContentProps) => {
  return (
    <View className="w-full flex-1 items-center justify-center bg-white">
      <LandingPage />
      {children}
    </View>
  );
};
