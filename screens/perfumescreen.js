import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function PerfumeScreen({ navigation }) {
  const menPerfumes = [
    {
      id: 1,
      name: "Dior Sauvage",
      image: require('../assets/dior.jpg'),
    },
    {
      id: 2,
      name: "Bleu de Chanel",
      image: require('../assets/chanel.jpg'),
    },
    {
      id: 3,
      name: "Armani Code",
      image: require('../assets/armani.jpg'),
    },
  ];

  const womenPerfumes = [
    {
      id: 1,
      name: "Chanel No.5",
      image: require('../assets/no5.jpg'),
    },
    {
      id: 2,
      name: "Dior J'adore",
      image: require('../assets/jadore.jpg'),
    },
    {
      id: 3,
      name: "Gucci Bloom",
      image: require('../assets/gucci.jpg'),
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Perfume Categories 💫</Text>

      {/* Men's Perfumes Section */}
      <TouchableOpacity onPress={() => navigation.navigate('MenPerfumeScreen')}>
        <Text style={styles.sectionTitle}>Men’s Perfumes 👔</Text>
      </TouchableOpacity>

      <View style={styles.grid}>
        {menPerfumes.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
          </View>
        ))}
      </View>

      {/* Women's Perfumes Section */}
      <TouchableOpacity onPress={() => navigation.navigate('WomenPerfumeScreen')}>
        <Text style={styles.sectionTitle}>Women’s Perfumes 👑</Text>
      </TouchableOpacity>

      <View style={styles.grid}>
        {womenPerfumes.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F5F2',
    padding: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4C4637',
    textAlign: 'center',
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2F3E46',
    marginVertical: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  card: {
    width: '31%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 110,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4C4637',
    paddingVertical: 6,
    textAlign: 'center',
  },
});
