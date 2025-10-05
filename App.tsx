import React from 'react';
import {StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import EventDetailScreen from './src/screens/EventDetailScreen';
import LanguageSelector from './src/components/LanguageSelector';
import {useTranslation} from 'react-i18next';
import './src/i18n';

// Define the type for our stack navigator
type RootStackParamList = {
  Home: undefined;
  EventDetail: {event: any};
};

const Stack = createStackNavigator<RootStackParamList>();

const App = (): React.JSX.Element => {
  const {t} = useTranslation();

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{
              title: t('home.title'),
              headerTitleStyle: {
                fontWeight: 'bold',
              },
              headerRight: () => <LanguageSelector />,
            }}
          />
          <Stack.Screen
            name="EventDetail"
            component={EventDetailScreen}
            options={{
              title: t('event.details'),
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;
