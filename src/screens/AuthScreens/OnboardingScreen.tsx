import React from 'react';
import { View, StyleSheet, Text, Button, Dimensions } from 'react-native';
import SwiperFlatList from 'react-native-swiper-flatlist';
import { saveData } from '../../utils/storage';

const { width, height } = Dimensions.get('window');

const OnboardingScreen = ({ navigation }: any) => {
  const finishOnboarding = async () => {
    await saveData('hasOnboarded', true);
    navigation.replace('SignUpWithMobile');
  };

  return (
    <SwiperFlatList
      showPagination
      paginationActiveColor="#fff"
      paginationDefaultColor="rgba(255,255,255,0.5)"
      paginationStyleItem={{ width: 10, height: 10, borderRadius: 5 }}
    >
      <View style={[styles.slide, { backgroundColor: '#000000' }]}>
        <Text style={styles.text}>🟢 Splash Screen 1</Text>
      </View>

      <View style={[styles.slide, { backgroundColor: '#000000' }]}>
        <Text style={styles.text}>🔵 Splash Screen 2</Text>
      </View>

      <View style={[styles.slide, { backgroundColor: '#000000' }]}>
        <Text style={styles.text}>🟣 Splash Screen 3</Text>
        <Button title="Get Started" onPress={finishOnboarding} />
      </View>
    </SwiperFlatList>
  );
};

const styles = StyleSheet.create({
  slide: {
    width, // full width of screen
    height, // full height of screen
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: { fontSize: 26, color: '#fff', textAlign: 'center', marginBottom: 20 },
});

export default OnboardingScreen;
