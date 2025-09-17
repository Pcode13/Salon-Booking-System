import { NavigationContainer } from '@react-navigation/native';
import React, { FC } from 'react';

import AuthStack from './AuthNavigator';

interface Props {}

const MainStack: FC<Props> = () => {
  return (
    <NavigationContainer>
      <AuthStack />
    </NavigationContainer>
  );
};

export default MainStack;
