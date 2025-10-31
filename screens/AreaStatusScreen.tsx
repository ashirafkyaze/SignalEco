import React from 'react';
import { View, Text, FlatList } from 'react-native';

const dummyAreaStatus = [
  { id: '1', area: 'Downtown', status: 'Clean' },
  { id: '2', area: 'Uptown', status: 'Needs Pickup' },
  { id: '3', area: 'Suburbs', status: 'Scheduled' },
];

export default function AreaStatusScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 20 }}>Area Waste Status</Text>
      <FlatList
        data={dummyAreaStatus}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ margin: 10 }}>
            <Text style={{ fontWeight: 'bold' }}>{item.area}</Text>
            <Text>Status: {item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}
