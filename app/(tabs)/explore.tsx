import React from 'react';
import {
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ACCENT = '#00c8ff';
const BG = '#0d0f14';
const CARD = '#13161f';
const BORDER = '#1e2230';
const MUTED = '#7a7f96';
const TEXT = '#e8eaf0';

const focusAreas = [
  {
    icon: '🛡️',
    title: 'Network Security',
    description:
      'Packet analysis, firewalls, intrusion detection, and securing enterprise networks.',
  },
  {
    icon: '🔑',
    title: 'Cryptography',
    description:
      'Symmetric and asymmetric encryption, hashing, PKI, and secure communication protocols.',
  },
  {
    icon: '💻',
    title: 'Ethical Hacking',
    description:
      'Vulnerability assessment, penetration testing methodologies, and responsible disclosure.',
  },
  {
    icon: '🕵️',
    title: 'Cyber Defence',
    description:
      'Threat monitoring, incident response, log analysis, and hardening endpoints.',
  },
];

const resources = [
  { label: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
  { label: 'Expo Documentation', url: 'https://docs.expo.dev/' },
  { label: 'React Native Docs', url: 'https://reactnative.dev/docs/getting-started' },
];

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={BG} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Explore</Text>
          <Text style={styles.subtitle}>
            Core cybersecurity domains and learning resources.
          </Text>
        </View>

        <View style={styles.section}>
          {focusAreas.map((area) => (
            <View key={area.title} style={styles.card}>
              <Text style={styles.cardIcon}>{area.icon}</Text>
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{area.title}</Text>
                <Text style={styles.cardDescription}>{area.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.linksCard}>
          <Text style={styles.sectionLabel}>Resources</Text>
          {resources.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.linkRow}
              onPress={() => Linking.openURL(item.url)}
              activeOpacity={0.7}
            >
              <Text style={styles.linkText}>{item.label}</Text>
              <Text style={styles.linkArrow}>→</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 40,
    gap: 20,
  },
  header: {
    gap: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: ACCENT,
  },
  subtitle: {
    fontSize: 14,
    color: MUTED,
    lineHeight: 20,
  },
  section: {
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    padding: 16,
  },
  cardIcon: {
    fontSize: 24,
    marginTop: 2,
  },
  cardBody: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT,
  },
  cardDescription: {
    fontSize: 13,
    color: MUTED,
    lineHeight: 20,
  },
  linksCard: {
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    padding: 16,
    gap: 10,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: MUTED,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: BORDER,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '600',
    color: ACCENT,
  },
  linkArrow: {
    fontSize: 16,
    color: ACCENT,
  },
});
