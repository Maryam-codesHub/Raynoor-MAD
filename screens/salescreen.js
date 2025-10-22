import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function SaleScreen() {
  const sales = [
    { 
      id: 1, 
      name: 'Floral Lawn Dress', 
      price: 'Rs. 1,499', 
      img: require('../assets/floral_lawn.jpg'),
    },
    { 
      id: 2, 
      name: 'Summer Printed Kurti', 
      price: 'Rs. 1,999', 
      img: require('../assets/summer_kurti.jpg'),
    },
    { 
      id: 3, 
      name: 'Pastel Floral 2-Piece', 
      price: 'Rs. 2,399', 
      img: require('../assets/pastel_flower.jpg'),
    },
    { 
      id: 4, 
      name: 'Chiffon Summer Suit', 
      price: 'Rs. 2,799', 
      img: require('../assets/chiffon_suit.jpg'),
    },
    { 
      id: 5, 
      name: 'Elegant Floral Maxi', 
      price: 'Rs. 3,199', 
      img: require('../assets/elegant_maxi.jpg'),
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🌸 Summer Floral Sale 🌸</Text>
      {sales.map((item) => (
        <View key={item.id} style={styles.card}>
          <Image source={item.img} style={styles.image} />
          <Text style={styles.text}>{item.name}</Text>
          <Text style={styles.price}>{item.price}</Text>
          <TouchableOpacity style={styles.btn}>
            <Text style={styles.btnText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    padding: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#4A6741',
    textAlign: 'center',
    marginVertical: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 230,
    borderRadius: 12,
    marginBottom: 10,
  },
  text: {
    fontSize: 18,
    color: '#4A6741',
    fontWeight: '600',
  },
  price: {
    fontSize: 16,
    color: '#B8860B',
    marginBottom: 8,
  },
  btn: {
    backgroundColor: '#FFDAB9',
    padding: 10,
    borderRadius: 8,
  },
  btnText: {
    color: '#4A6741',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 16,
  },
});
