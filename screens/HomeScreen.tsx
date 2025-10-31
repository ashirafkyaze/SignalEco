import React from 'react';
import { View, Text, Button } from 'react-native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

type RootTabParamList = {
  Home: undefined;
  'Request Pickup': undefined;
  'Area Status': undefined;
  Profile: undefined;
};

type HomeScreenNavigationProp = BottomTabNavigationProp<RootTabParamList, 'Home'>;

export default function HomeScreen({ navigation }: { navigation: HomeScreenNavigationProp }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>SignalEco</Text>
      <Text>Welcome to the Waste Management App!</Text>
      <Button title="Request Pickup" onPress={() => navigation.navigate('Request Pickup')} />
      <Button title="Area Status" onPress={() => navigation.navigate('Area Status')} />
    </View>
  );
}
