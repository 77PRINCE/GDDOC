import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// ─── Types ────────────────────────────────────────────────────────────────────
type SettingRowProps = {
  icon: any;
  iconBg: string;
  label: string;
  sublabel?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
};

// ─── Reusable setting row ─────────────────────────────────────────────────────
function SettingRow({ icon, iconBg, label, sublabel, onPress, rightElement }: SettingRowProps) {
  return (
    <TouchableOpacity style={styles.settingRow} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.settingIcon, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={18} color="#fff" />
      </View>
      <View style={styles.settingText}>
        <Text style={styles.settingLabel}>{label}</Text>
        {sublabel ? <Text style={styles.settingSubLabel}>{sublabel}</Text> : null}
      </View>
      {rightElement ?? (
        <Ionicons name="chevron-forward" size={18} color="#C7C7CC" />
      )}
    </TouchableOpacity>
  );
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* ── Header / Avatar ─────────────────────────────────────────── */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarRing}>
            <View style={styles.avatar}>
              <Text style={styles.avatarInitial}>P</Text>
            </View>
          </View>
          <Text style={styles.userName}>Princewill</Text>
          <Text style={styles.userHandle}>@princewill · Member since 2024</Text>
          <TouchableOpacity style={styles.editProfileBtn}>
            <Ionicons name="pencil-outline" size={14} color="#0a7ea4" />
            <Text style={styles.editProfileText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* ── Stats Bar ───────────────────────────────────────────────── */}
        <View style={styles.statsBar}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>8</Text>
            <Text style={styles.statLabel}>Wishlist</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Reviews</Text>
          </View>
        </View>

        {/* ── Account ─────────────────────────────────────────────────── */}
        <Section title="Account">
          <SettingRow icon="person-outline" iconBg="#5856D6" label="Personal Information" sublabel="Name, email, phone" />
          <View style={styles.divider} />
          <SettingRow icon="location-outline" iconBg="#34C759" label="Saved Addresses" sublabel="Manage delivery addresses" />
          <View style={styles.divider} />
          <SettingRow icon="card-outline" iconBg="#FF9500" label="Payment Methods" sublabel="Cards & wallets" />
          <View style={styles.divider} />
          <SettingRow icon="bag-outline" iconBg="#0a7ea4" label="Order History" sublabel="Track & review past orders" />
        </Section>

        {/* ── Preferences ─────────────────────────────────────────────── */}
        <Section title="Preferences">
          <SettingRow
            icon="notifications-outline"
            iconBg="#FF3B30"
            label="Push Notifications"
            rightElement={
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#E5E5EA', true: '#0a7ea4' }}
                thumbColor="#fff"
              />
            }
          />
          <View style={styles.divider} />
          <SettingRow
            icon="moon-outline"
            iconBg="#1C1C1E"
            label="Dark Mode"
            rightElement={
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: '#E5E5EA', true: '#0a7ea4' }}
                thumbColor="#fff"
              />
            }
          />
          <View style={styles.divider} />
          <SettingRow icon="language-outline" iconBg="#30B0C7" label="Language" sublabel="English (US)" />
          <View style={styles.divider} />
          <SettingRow icon="pricetag-outline" iconBg="#FF9500" label="Currency" sublabel="USD ($)" />
        </Section>

        {/* ── Security ────────────────────────────────────────────────── */}
        <Section title="Security & Privacy">
          <SettingRow icon="lock-closed-outline" iconBg="#FF3B30" label="Change Password" />
          <View style={styles.divider} />
          <SettingRow
            icon="finger-print-outline"
            iconBg="#5856D6"
            label="Biometric Login"
            rightElement={
              <Switch
                value={biometricEnabled}
                onValueChange={setBiometricEnabled}
                trackColor={{ false: '#E5E5EA', true: '#0a7ea4' }}
                thumbColor="#fff"
              />
            }
          />
          <View style={styles.divider} />
          <SettingRow icon="shield-checkmark-outline" iconBg="#34C759" label="Privacy Settings" sublabel="Data & ad preferences" />
          <View style={styles.divider} />
          <SettingRow icon="eye-off-outline" iconBg="#8E8E93" label="Two-Factor Authentication" sublabel="Not enabled" />
        </Section>

        {/* ── Support ─────────────────────────────────────────────────── */}
        <Section title="Support">
          <SettingRow icon="help-circle-outline" iconBg="#0a7ea4" label="Help Center" />
          <View style={styles.divider} />
          <SettingRow icon="chatbubble-outline" iconBg="#30B0C7" label="Contact Us" sublabel="support@gdgapp.com" />
          <View style={styles.divider} />
          <SettingRow icon="star-outline" iconBg="#FF9500" label="Rate the App" />
          <View style={styles.divider} />
          <SettingRow icon="document-text-outline" iconBg="#8E8E93" label="Terms & Privacy Policy" />
        </Section>

        {/* ── App Version ─────────────────────────────────────────────── */}
        <Text style={styles.version}>GDGoc App v1.0.0</Text>

        {/* ── Sign Out ────────────────────────────────────────────────── */}
        <TouchableOpacity style={styles.signOutBtn} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={20} color="#FF3B30" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <View style={{ height: 120 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7' },
  scroll:    { paddingTop: 10 },

  // ── Profile header ──────────────────────────────────────────────────────
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  avatarRing: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: '#0a7ea4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#1E1E1E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: { fontSize: 32, fontWeight: '700', color: '#fff' },
  userName:     { fontSize: 22, fontWeight: '800', color: '#111', marginBottom: 4 },
  userHandle:   { fontSize: 13, color: '#8E8E93', marginBottom: 14 },
  editProfileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: '#0a7ea4',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  editProfileText: { color: '#0a7ea4', fontWeight: '600', fontSize: 13 },

  // ── Stats ────────────────────────────────────────────────────────────────
  statsBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 18,
    marginBottom: 22,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  statItem:    { flex: 1, alignItems: 'center' },
  statValue:   { fontSize: 20, fontWeight: '800', color: '#111' },
  statLabel:   { fontSize: 12, color: '#8E8E93', marginTop: 2 },
  statDivider: { width: 1, backgroundColor: '#E5E5EA' },

  // ── Sections ─────────────────────────────────────────────────────────────
  section:      { marginHorizontal: 18, marginBottom: 20 },
  sectionTitle: { fontSize: 13, fontWeight: '600', color: '#8E8E93', marginBottom: 8, marginLeft: 4, letterSpacing: 0.5, textTransform: 'uppercase' },
  sectionCard:  { backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },

  // ── Setting row ───────────────────────────────────────────────────────────
  settingRow:    { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 13 },
  settingIcon:   { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  settingText:   { flex: 1 },
  settingLabel:  { fontSize: 15, fontWeight: '500', color: '#111' },
  settingSubLabel: { fontSize: 12, color: '#8E8E93', marginTop: 1 },
  divider:       { height: 1, backgroundColor: '#F2F2F7', marginLeft: 62 },

  // ── Footer ───────────────────────────────────────────────────────────────
  version: { textAlign: 'center', fontSize: 12, color: '#C7C7CC', marginBottom: 16 },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 18,
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  signOutText: { color: '#FF3B30', fontSize: 16, fontWeight: '700' },
});
