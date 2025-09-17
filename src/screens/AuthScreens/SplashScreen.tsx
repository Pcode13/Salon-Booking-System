import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import Page from '../../ui/Page';
import FastImage from 'react-native-fast-image';
import { APP_LOGO } from '../../assets/constant';
import { getBoolData } from '../../utils/storage';
import { Routes } from '../../routes/types';

type SplashNavProp = NavigationProp<Routes, 'Home' | 'OnboardingScreen'>;

const SplashScreen = () => {
  const navigation = useNavigation<SplashNavProp>();

  useEffect(() => {
    const checkOnboarding = async () => {
      const hasOnboarded = await getBoolData('hasOnboarded');
      if (hasOnboarded) {
        navigation.navigate('Home');
      } else {
        navigation.navigate('OnboardingScreen');
      }
    };

    const timer = setTimeout(() => {
      checkOnboarding(); // call async function
    }, 3000); // 3-second splash

    return () => clearTimeout(timer); // cleanup on unmount
  }, [navigation]);
  return (
    <Page style={styles.container} background="#ffffff">
      <FastImage
        style={styles.logo}
        source={APP_LOGO} // ✅ Correct usage
        resizeMode={FastImage.resizeMode.contain}
      />
    </Page>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
  },
});

export default SplashScreen;
