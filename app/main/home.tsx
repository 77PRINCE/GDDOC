import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, SafeAreaView, Dimensions, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DUMMY_PRODUCTS } from './_data';
import { useShop } from '../shop-context';
import { useNotification } from '../notification-context';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width * 0.6;

export default function HomeScreen() {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const { notify } = useNotification();

  const featuredProducts = DUMMY_PRODUCTS.slice(0, 3);
  const newArrivals = DUMMY_PRODUCTS.slice(3, 6);

  const renderProduct = ({ item }: any) => (
    <View style={styles.productCard}>
      <TouchableOpacity
        style={styles.heartBtn}
        onPress={() => toggleWishlist(item.id, item.name, notify)}
      >
        <Ionicons
          name={wishlist.includes(item.id) ? 'heart' : 'heart-outline'}
          size={22}
          color={wishlist.includes(item.id) ? '#FF3B30' : '#888'}
        />
      </TouchableOpacity>

      <Image source={{ uri: item.image }} style={styles.productImage} />
      <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
      <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>

      <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(item, notify)}>
        <Text style={styles.addBtnText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, Princewill!</Text>
            <Text style={styles.subGreeting}>Let's find something beautiful.</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarInitial}>P</Text>
          </View>
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Summer Collection</Text>
          <Text style={styles.bannerSub}>Get up to 50% off</Text>
          <TouchableOpacity style={styles.bannerBtn}>
            <Text style={styles.bannerBtnText}>Shop Now</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured</Text>
          <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
        </View>

        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          data={featuredProducts}
          keyExtractor={(item) => item.id}
          renderItem={renderProduct}
        />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>New Arrivals</Text>
          <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
        </View>

        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          data={newArrivals}
          keyExtractor={(item) => item.id}
          renderItem={renderProduct}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  scrollContent: { paddingBottom: 120 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10, marginBottom: 20 },
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#111' },
  subGreeting: { fontSize: 14, color: '#666', marginTop: 2 },
  avatar: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#1E1E1E', justifyContent: 'center', alignItems: 'center' },
  avatarInitial: { color: '#fff', fontWeight: '800', fontSize: 18 },
  banner: { backgroundColor: '#0a7ea4', marginHorizontal: 20, borderRadius: 20, padding: 20, marginBottom: 25 },
  bannerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 5 },
  bannerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginBottom: 15 },
  bannerBtn: { backgroundColor: '#fff', alignSelf: 'flex-start', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20 },
  bannerBtnText: { color: '#0a7ea4', fontWeight: 'bold' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 15 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#111' },
  seeAll: { color: '#0a7ea4', fontWeight: '600' },
  horizontalList: { paddingHorizontal: 15, marginBottom: 25 },
  productCard: { width: ITEM_WIDTH, backgroundColor: '#fff', borderRadius: 16, padding: 10, marginHorizontal: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 3 },
  heartBtn: { position: 'absolute', right: 10, top: 10, zIndex: 1, backgroundColor: 'rgba(255,255,255,0.8)', borderRadius: 15, padding: 5 },
  productImage: { width: '100%', height: 140, borderRadius: 12, marginBottom: 10 },
  productName: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 5 },
  productPrice: { fontSize: 16, fontWeight: 'bold', color: '#0a7ea4', marginBottom: 10 },
  addBtn: { backgroundColor: '#111', borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
  addBtnText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
