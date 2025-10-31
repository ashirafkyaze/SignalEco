import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';

export default function RequestPickupScreen() {
  const [address, setAddress] = useState('');
  const [wasteType, setWasteType] = useState('');

  const handleRequest = () => {
    if (!address || !wasteType) {
      Alert.alert('Please fill all fields');
      return;
    }
    Alert.alert('Pickup Requested', `Address: ${address}\nType: ${wasteType}`);
    setAddress('');
    setWasteType('');
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 20 }}>Request Waste Pickup</Text>
      <TextInput
        placeholder="Enter your address"
        value={address}
        onChangeText={setAddress}
        style={{ borderWidth: 1, width: 250, margin: 10, padding: 8 }}
      />
      <TextInput
        placeholder="Type of waste (e.g. plastic, organic)"
        value={wasteType}
        onChangeText={setWasteType}
        style={{ borderWidth: 1, width: 250, margin: 10, padding: 8 }}
      />
      <Button title="Request Pickup" onPress={handleRequest} />
    </View>
  );
}
