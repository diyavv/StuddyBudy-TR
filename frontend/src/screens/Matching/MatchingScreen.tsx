// frontend/src/screens/Matching/MatchingScreen.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function MatchingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Eşleşme</Text>
      <Text style={styles.subtitle}>Benzer ilgi alanlarına sahip çalışma arkadaşları bul!</Text>
      
      <TouchableOpacity style={styles.card}>
        <Text style={styles.cardTitle}>🎯 Hemen Eşleş</Text>
        <Text style={styles.cardDesc}>Rastgele bir çalışma arkadaşı bul</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.cardTitle}>🔍 Filtrele</Text>
        <Text style={styles.cardDesc}>Konu ve seviyeye göre ara</Text>
      </TouchableOpacity>

      <Text style={styles.comingSoon}>🚧 Bu özellik geliştirme aşamasında</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', padding: 20, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1e293b', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#64748b', marginBottom: 32 },
  card: { backgroundColor: '#fff', padding: 24, borderRadius: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b', marginBottom: 4 },
  cardDesc: { fontSize: 14, color: '#64748b' },
  comingSoon: { textAlign: 'center', color: '#94a3b8', marginTop: 40, fontStyle: 'italic' },
});