import React, { FC } from 'react';
import { View, StyleSheet, Text } from 'react-native';

interface Props {}

const Otp: FC<Props> = () => {
  return (
    <View style={styles.container}>
      <Text> Hello Typescript otp</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
});

export default Otp;
