import React, { FC, ReactNode } from 'react';
import {
  StyleSheet,
  View,
  StyleProp,
  ViewStyle,
  StatusBar,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { isFullScreenCapable } from '../utils/helper';

interface Props {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  background?: string;
}

const Page: FC<Props> = ({ children, style, background }) => {
  const insets = useSafeAreaInsets();
  const backgroundColor = background || '#ffffff';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <StatusBar
        // translucent
        // backgroundColor="transparent" // Android
        barStyle="dark-content" // iOS + Android text/icons
      />
      <View
        style={[
          styles.innerContainer,
          style,
          {
            paddingTop: isFullScreenCapable() ? insets.top : 0,
            paddingBottom: insets.bottom,
          },
        ]}
      >
        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    paddingHorizontal: 2,
  },
});

export default Page;
