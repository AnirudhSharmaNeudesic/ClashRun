import React from 'react';
import { View, Text, Image, ImageBackground } from 'react-native';
import { PluseRing } from '../components/PluseRing';

export const LandingPage = () => {
  return (
    <ImageBackground
      source={require('../assets/clashRunBgImage.jpg')} // <-- your background image
      resizeMode="cover"
      className="flex-1 w-full"
    >
      <View className="flex-1 bg-[#0c0e12]/85 w-full">
        
        <View className="items-center pt-6">
          <PluseRing size={120} delay={0} />
          <PluseRing size={120} delay={600} />
          <PluseRing size={120} delay={1200} />

          <Image
            source={require('../assets/clashRunLogo.jpg')}
            className="rounded-full"
            style={{paddingTop:10, height: 120, width: 120, marginBottom: 40 }}
            resizeMode="contain"
          />

          <Text className="mb-4 text-4xl font-bold">
            <Text className="text-[#fcfa92]">Clash</Text>
            <Text className="text-[#849ccd]">Run</Text>
          </Text>

          <Text
            className="text-2xl"
            style={{
              fontFamily: 'InterLight',
              color: '#4e8592ff',
            }}
          >
            Run.  Claim.  Conquer. 
          </Text>
        </View>

      </View>
    </ImageBackground>
  );
};
