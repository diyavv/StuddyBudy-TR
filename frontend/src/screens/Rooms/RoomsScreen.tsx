import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

interface RoomsScreenProps {
  navigation: any;
}

export default function RoomsScreen({ navigation }: RoomsScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Çalışma Odaları</Text>
      <Text>Henüz oda yok</Text>
      <Button 
        title="Geri Dön" 
        onPress={() => navigation.goBack()} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});