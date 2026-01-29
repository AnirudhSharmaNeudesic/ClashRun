import React from 'react';
import { View, Text, Image, ImageBackground } from 'react-native';
import { PluseRing } from '../components/PluseRing';
import Login from 'components/Login';

export const LandingPage = () => {

  
  return (
    <ImageBackground
      source={require('../assets/clashRunBgImage.jpg')}
      resizeMode="cover"
      style={{ flex: 1 }}>
      <View className="w-full flex-1 bg-[#0c0e12]/85" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <View className="items-center pt-6" style={{ marginTop: 40, alignItems: 'center' }}>
          <PluseRing size={120} delay={0} />
          <PluseRing size={120} delay={600} />
          <PluseRing size={120} delay={1200} />

          <Image
            source={require('../assets/clashRunLogo.jpg')}
            className="rounded-full"
            style={{ paddingTop: 20, height: 120, width: 120, marginBottom: 40, borderRadius: 60 }}
            resizeMode="contain"
          />

          <Text
            style={{
              marginBottom: 16,
              fontSize: 48, 
              fontWeight: '700',
            }}>
            <Text
              style={{
                color: '#f5f26ad7',
                fontSize: 48,
              }}>
              Clash
            </Text>
            <Text
              style={{
                color: '#5388f2af',
                fontSize: 48,
              }}>
              Run
            </Text>
          </Text>
          <Text
            style={{
              fontFamily: 'InterLight',
              color: '#4e8592ff',
              fontSize: 35,
            }}>
            Run. Claim. Conquer.
          </Text>
          <View style={{ marginTop: 40,padding:10 }}>
            <Login />
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};
