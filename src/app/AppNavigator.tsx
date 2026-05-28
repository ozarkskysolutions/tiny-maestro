import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';

import { HomeScreen } from '../screens/HomeScreen';
import { MicTestScreen } from '../screens/MicTestScreen';
import { PracticeScreen } from '../screens/PracticeScreen';

type RouteName = 'home' | 'practice' | 'micTest';

export function AppNavigator() {
  const [routeName, setRouteName] = useState<RouteName>('home');

  return (
    <>
      {routeName === 'home' ? (
        <HomeScreen
          onOpenMicTest={() => setRouteName('micTest')}
          onStartPractice={() => setRouteName('practice')}
        />
      ) : routeName === 'practice' ? (
        <PracticeScreen onBackHome={() => setRouteName('home')} />
      ) : (
        <MicTestScreen onBackHome={() => setRouteName('home')} />
      )}
      <StatusBar style="dark" />
    </>
  );
}
