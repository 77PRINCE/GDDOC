import React, { useEffect, useRef, useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Animated, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useShop } from '../shop-context';
import { LinearGradient } from 'expo-linear-gradient';

const MAX_TABS   = 5;
const PILL_H     = 66;   // exact pill height
const ICON_RISE  = 22;   // how far active icons rise above pill center
const CART_EXTRA = 8;    // extra rise for cart FAB on top of ICON_RISE

export default function CustomTabBar({ state, navigation }: any) {
  const { cart, wishlist } = useShop();

  if (!state?.routes?.length) return null;

  const routeCount = state.routes.length;
  const [pillWidth, setPillWidth] = useState(0);
  const tabWidth = pillWidth > 0 ? pillWidth / routeCount : 0;

  // Horizontal gliding background
  const glideX = useRef(new Animated.Value(0)).current;

  // One vertical-rise value per slot (pre-allocated, stable)
  const riseY = useRef(
    Array.from({ length: MAX_TABS }, () => new Animated.Value(0))
  ).current;

  const firstRun = useRef(true);

  useEffect(() => {
    if (tabWidth <= 0) return;

    if (firstRun.current) {
      // Snap immediately on first render — no animation
      glideX.setValue(state.index * tabWidth);
      for (let i = 0; i < MAX_TABS; i++) {
        riseY[i].setValue(i === state.index ? -ICON_RISE : 0);
      }
      firstRun.current = false;
      return;
    }

    // 1. Glide the background bubble
    Animated.spring(glideX, {
      toValue: state.index * tabWidth,
      useNativeDriver: true,
      bounciness: 100,
      speed: 10,
    }).start();

    // 2. All icons — active goes UP, all others go back to 0
    for (let i = 0; i < routeCount && i < MAX_TABS; i++) {
      const isActive   = i === state.index;
      const isCartSlot = state.routes[i]?.name === 'cart';
      // Cart rises a bit more so it peeks above other icons
      const target = isActive ? -(ICON_RISE + (isCartSlot ? CART_EXTRA : 0)) : 0;

      Animated.spring(riseY[i], {
        toValue: target,
        useNativeDriver: true,
        bounciness: 12,
        speed: 10,
      }).start();
    }
  }, [state.index, tabWidth]);

  const getIconName = (name: string, focused: boolean): any => {
    switch (name) {
      case 'home':     return focused ? 'home'          : 'home-outline';
      case 'search':   return focused ? 'search'        : 'search-outline';
      case 'cart':     return focused ? 'cart'          : 'cart-outline';
      case 'wishlist': return focused ? 'heart'         : 'heart-outline';
      case 'profile':  return focused ? 'person'        : 'person-outline';
      default:         return 'ellipse-outline';
    }
  };

  return (
    // paddingTop = ICON_RISE so risen icons never clip
    <View style={[styles.outerWrapper, { paddingTop: ICON_RISE + CART_EXTRA + 4 }]}>
      <View
        style={styles.pill}
        onLayout={(e) => setPillWidth(e.nativeEvent.layout.width)}
      >
        {/* ── Gliding gradient circle ──────────────────────────────────── */}
        {pillWidth > 0 && (
          <Animated.View
            pointerEvents="none"
            style={[styles.bubble, { width: tabWidth, transform: [{ translateX: glideX }] }]}
          >
            <LinearGradient
              colors={['#222', '#444']}
              style={styles.bubbleCircle}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <View style={styles.bubbleGlow} />
          </Animated.View>
        )}

        {/* ── Tab buttons ─────────────────────────────────────────────── */}
        {state.routes.map((route: any, index: number) => {
          if (index >= MAX_TABS) return null;
          const isFocused  = state.index === index;
          const isCartTab  = route.name === 'cart';
          const cartCount  = cart.length;
          const wlCount    = wishlist.length;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tabBtn}
              activeOpacity={isCartTab ? 0.85 : 1}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
            >
              <Animated.View
                style={[
                  styles.iconWrap,
                  { transform: [{ translateY: riseY[index] }] },
                ]}
              >
                {/* Cart gets a large gradient circle; others get a plain icon */}
                {isCartTab ? (
                  <LinearGradient
                    colors={isFocused ? ['#00c6ff', '#0072ff'] : ['#0a7ea4', '#005f7f']}
                    style={styles.cartCircle}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Ionicons
                      name={getIconName(route.name, isFocused)}
                      size={28}
                      color="#fff"
                    />
                  </LinearGradient>
                ) : (
                  <Ionicons
                    name={getIconName(route.name, isFocused)}
                    size={isFocused ? 26 : 23}
                    color={isFocused ? '#ffffff' : '#7A7A7A'}
                  />
                )}

                {/* Cart badge */}
                {isCartTab && cartCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{cartCount > 9 ? '9+' : cartCount}</Text>
                  </View>
                )}

                {/* Wishlist badge dot */}
                {route.name === 'wishlist' && wlCount > 0 && (
                  <View style={styles.dot} />
                )}
              </Animated.View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrapper: {
    position: 'absolute',
    bottom: 20,
    left: 24,   // Adequate margin — not too edgy
    right: 24,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    borderRadius: 34,
    height: PILL_H,
    // Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 18,
    overflow: 'visible', // Let risen icons poke above the pill
  },
  // The animated container that glides horizontally
  bubble: {
    position: 'absolute',
    top: -ICON_RISE, // Raised to match the active icon's position
    left: 0,
    height: PILL_H,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 0,
  },
  bubbleCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    elevation: 6,
  },
  bubbleGlow: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#fff',
    opacity: 0.04,
  },
  // Each tab takes an equal slice
  tabBtn: {
    flex: 1,
    height: PILL_H,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    overflow: 'visible',
  },
  // Holds the icon (and rises/drops via translateY)
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Cart's distinctive large circle
  cartCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0072ff',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 14,
    borderWidth: 3,
    borderColor: '#F5F5F5',
  },
  // Cart item count badge
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    backgroundColor: '#FF3B30',
    borderRadius: 10,
    minWidth: 19,
    height: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#F5F5F5',
    paddingHorizontal: 3,
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  // Wishlist small dot
  dot: {
    position: 'absolute',
    top: -3,
    right: -3,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#FF3B30',
    borderWidth: 1.5,
    borderColor: '#1C1C1E',
  },
});
