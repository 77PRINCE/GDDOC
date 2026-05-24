import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, FlatList, TextInput,
  TouchableOpacity, Image, SafeAreaView, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DUMMY_PRODUCTS, CATEGORIES } from './_data';
import { useShop } from '../shop-context';
import { useNotification } from '../notification-context';

const { width } = Dimensions.get('window');
const CARD_W = (width - 48) / 2; // 2 columns, 16px outer padding each side + 16px gap

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const { notify } = useNotification();

  const filtered = useMemo(() => {
    return DUMMY_PRODUCTS.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(query.toLowerCase());
      const matchCat    = activeCategory === 'All' || p.category === activeCategory;
      return matchSearch && matchCat;
    });
  }, [query, activeCategory]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Search bar */}
      <View style={styles.headerPad}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#888" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.input}
            placeholder="Search products…"
            placeholderTextColor="#aaa"
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={20} color="#aaa" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category pills — sourced from _data.ts CATEGORIES */}
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={CATEGORIES}
        keyExtractor={(c) => c}
        contentContainerStyle={styles.pillRow}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.pill, activeCategory === item && styles.pillActive]}
            onPress={() => setActiveCategory(item)}
          >
            <Text style={[styles.pillText, activeCategory === item && styles.pillTextActive]}>
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Results count */}
      <Text style={styles.resultsLabel}>
        {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
        {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
      </Text>

      {/* Product grid */}
      <FlatList
        data={filtered}
        keyExtractor={(p) => p.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={60} color="#ddd" />
            <Text style={styles.emptyText}>No products found</Text>
            <Text style={styles.emptySub}>Try a different keyword or category</Text>
          </View>
        }
        renderItem={({ item }) => {
          const inWishlist = wishlist.includes(item.id);
          return (
            <View style={[styles.card, { width: CARD_W }]}>
              <TouchableOpacity
                style={styles.heartBtn}
                onPress={() => toggleWishlist(item.id, item.name, notify)}
              >
                <Ionicons
                  name={inWishlist ? 'heart' : 'heart-outline'}
                  size={20}
                  color={inWishlist ? '#FF3B30' : '#aaa'}
                />
              </TouchableOpacity>

              <Image source={{ uri: item.image }} style={styles.img} />

              <View style={styles.cardBody}>
                <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                <TouchableOpacity
                  style={styles.addBtn}
                  onPress={() => addToCart(item, notify)}
                >
                  <Ionicons name="cart-outline" size={14} color="#fff" style={{ marginRight: 4 }} />
                  <Text style={styles.addBtnText}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F7' },

  // ── Search header ─────────────────────────────────────────────────────────
  headerPad: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 10 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 46,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  input: { flex: 1, fontSize: 15, color: '#111' },

  // ── Category pills ────────────────────────────────────────────────────────
  pillRow: { paddingHorizontal: 16, paddingBottom: 12, gap: 8 },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  pillActive: { backgroundColor: '#1C1C1E', borderColor: '#1C1C1E' },
  pillText: { fontSize: 13, fontWeight: '600', color: '#555' },
  pillTextActive: { color: '#fff' },

  // ── Results label ─────────────────────────────────────────────────────────
  resultsLabel: { paddingHorizontal: 16, fontSize: 13, color: '#8E8E93', marginBottom: 8 },

  // ── Grid ──────────────────────────────────────────────────────────────────
  grid: { paddingHorizontal: 16, paddingBottom: 130 },
  row: { justifyContent: 'space-between', marginBottom: 14 },

  // ── Product card ──────────────────────────────────────────────────────────
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  heartBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 1,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 14,
    padding: 5,
  },
  img: { width: '100%', height: 130, resizeMode: 'cover' },
  cardBody: { padding: 10 },
  name: { fontSize: 13, fontWeight: '600', color: '#1C1C1E', marginBottom: 2, lineHeight: 18 },
  category: { fontSize: 11, color: '#0a7ea4', fontWeight: '600', marginBottom: 4 },
  price: { fontSize: 15, fontWeight: '800', color: '#111', marginBottom: 8 },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1C1C1E',
    borderRadius: 8,
    paddingVertical: 7,
  },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },

  // ── Empty state ───────────────────────────────────────────────────────────
  empty: { flex: 1, alignItems: 'center', paddingTop: 60 },
  emptyText: { fontSize: 17, fontWeight: '700', color: '#333', marginTop: 16 },
  emptySub: { fontSize: 13, color: '#aaa', marginTop: 6 },
});
