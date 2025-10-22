 import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/homescreen';
import WinterScreen from './screens/winterscreen';
import SummerScreen from './screens/summerscreen';
import SaleScreen from './screens/salescreen';
import PretScreen from'./screens/pretscreen';
import PerfumeScreen from './screens/perfumescreen';
 import UnstichedScreen from './screens/unstitchedscreen';
 

import MenPerfumeScreen from './screens/menperfumescreen';
import WomenPerfumeScreen from './screens/womenperfumescreen';

// ... baaki screens

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="HomeScreen">
        <Stack.Screen name="HomeScreen" component={HomeScreen} options={{ title: 'RAYNOOR Store' }} />
        <Stack.Screen name="WinterScreen" component={WinterScreen} options={{ title: 'Winter Collection' }} />
        <Stack.Screen name="SummerScreen" component={SummerScreen} options={{ title: 'Summer Collection' }} />
        <Stack.Screen name="PretScreen" component={PretScreen} options={{ title: 'Pret Collection' }} />
        <Stack.Screen name="SaleScreen" component={SaleScreen} options={{ title: 'Sale Screen' }} />
        <Stack.Screen name="UnstichedScreen" component={UnstichedScreen} options={{ title: 'Unstiched Collection' }} />
        <Stack.Screen name="PerfumeScreen" component={PerfumeScreen} options={{ title: 'Perfume Collection' }} />
        <Stack.Screen name="WomenPerfumeScreen" component={WomenPerfumeScreen} options={{ title: 'Women Perfume Collection' }} />
        <Stack.Screen name="MenPerfumeScreen" component={MenPerfumeScreen} options={{ title: 'Men Perfume Collection' }} />
        {/* Baaki screens yahin add karo */}

      </Stack.Navigator>
    </NavigationContainer>
  );
}
