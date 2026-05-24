import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { useShop } from '../shop-context';
import { Ionicons } from '@expo/vector-icons';
import { DUMMY_PRODUCTS } from './_data';
import { useNotification } from '../notification-context';

export default function WishlistScreen() {
  const { wishlist, toggleWishlist, addToCart } = useShop();
  const { notify } = useNotification();

  const wishlistProducts = DUMMY_PRODUCTS.filter((p) => wishlist.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.headerTitle}>My Wishlist</Text>
        <View style={styles.emptyState}>
          <Ionicons name="heart-outline" size={64} color="#ccc" />
          <Text style={styles.emptyText}>Your wishlist is empty.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>My Wishlist</Text>
      <FlatList
        data={wishlistProducts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.cardInfo}>
              <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
              <Text style={styles.price}>${item.price.toFixed(2)}</Text>
              <TouchableOpacity
                style={styles.addBtn}
                onPress={() => addToCart(item, notify)}
              >
                <Text style={styles.addBtnText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              onPress={() => toggleWishlist(item.id, item.name, notify)}
              style={styles.removeBtn}
            >
              <Ionicons name="heart" size={22} color="#FF3B30" />
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#111', marginHorizontal: 20, marginTop: 20, marginBottom: 10 },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { marginTop: 10, fontSize: 16, color: '#888' },
  listContent: { padding: 20, paddingBottom: 120 },
  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, padding: 12, marginBottom: 15, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 3, alignItems: 'center' },
  image: { width: 80, height: 80, borderRadius: 12 },
  cardInfo: { flex: 1, marginLeft: 14 },
  name: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 4 },
  price: { fontSize: 15, fontWeight: 'bold', color: '#0a7ea4', marginBottom: 8 },
  addBtn: { backgroundColor: '#111', borderRadius: 8, paddingVertical: 7, paddingHorizontal: 14, alignSelf: 'flex-start' },
  addBtnText: { color: '#fff', fontWeight: '600', fontSize: 13 },
  removeBtn: { padding: 8 },
});
