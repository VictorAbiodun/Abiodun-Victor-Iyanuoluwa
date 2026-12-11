// This is the Home screen of my app — the first thing anyone sees when they open it.
// It's built with React Native, which lets me write one codebase that works on both
// Android, iOS, and the web.

import React from 'react';
import {
  View,       // Like a <div> in HTML — a box to hold things
  Text,       // For displaying any text on screen
  ScrollView, // Makes the page scrollable when content is too long
  StyleSheet, // Used to write our CSS-like styles at the bottom
  StatusBar,  // Controls the top bar of the phone (time, battery, etc.)
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// SafeAreaView makes sure content doesn't hide behind the phone's notch or home bar

// ─── My Color Palette ───────────────────────────────────────────────
// Instead of typing colors everywhere, I save them as named variables.
// This way, if I want to change a color, I only change it in one place.
const ACCENT = '#00c8ff';   // Bright cyan — used for my name and highlights
const ACCENT2 = '#7b5ea7';  // Purple — used for the avatar ring
const BG = '#0d0f14';       // Very dark navy — the background of the whole app
const CARD = '#13161f';     // Slightly lighter dark — for cards and panels
const BORDER = '#1e2230';   // Subtle border color between sections
const MUTED = '#7a7f96';    // Grey — for less important text like labels
const TEXT = '#e8eaf0';     // Off-white — for regular body text

// ─── My Skill Badges ────────────────────────────────────────────────
// These are the small pill-shaped labels that show my areas of study.
// I store them in an array so I can loop through and display them easily.
const badges = [
  '🛡️ Network Security',
  '🔑 Cryptography',
  '💻 Ethical Hacking',
  '🕵️ Cyber Defence',
];

// ─── My Info Cards ──────────────────────────────────────────────────
// Each object here represents one info card (icon, label, value).
// Storing them like this is cleaner than repeating the same card layout 4 times.
const infoItems = [
  { icon: '🎓', label: 'Programme', value: 'Cybersecurity' },
  { icon: '🆔', label: 'Matric Number', value: 'RUN/CYB/22/13073' },
  { icon: '🏫', label: 'University', value: "Redeemer's University" },
  { icon: '📅', label: 'Entry Year', value: '2022' },
];

// ─── The Main Screen Component ──────────────────────────────────────
// A "component" in React is basically a function that returns what should
// appear on screen. This one is the Home tab — my personal intro page.
export default function HomeScreen() {
  return (
    // SafeAreaView wraps everything so nothing gets cut off by the phone's edges
    <SafeAreaView style={styles.safe}>

      {/* StatusBar sets the top bar to light text (white) on a dark background */}
      <StatusBar barStyle="light-content" backgroundColor={BG} />

      {/* ScrollView lets the user scroll if the content doesn't fit on one screen */}
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false} // Hides the scroll bar on the side
      >

        {/* ── AVATAR SECTION ──────────────────────────────────────────
            This is the circle at the top with my initials "AV".
            The outer ring (avatarRing) is purple, and the inner circle
            (avatar) is dark with my initials in cyan. */}
        <View style={styles.avatarRing}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AV</Text>
          </View>
        </View>

        {/* ── MAIN INTRO CARD ─────────────────────────────────────────
            This card holds my name, title tag, bio, and skill badges. */}
        <View style={styles.card}>

          {/* My name in big cyan text */}
          <Text style={styles.name}>Abiodun Victor</Text>

          {/* The small pill that says "Cybersecurity Student" */}
          <View style={styles.tagWrap}>
            <Text style={styles.tag}>🔐 Cybersecurity Student</Text>
          </View>

          {/* A short paragraph about me */}
          <Text style={styles.bio}>
            Hey there! I&apos;m Abiodun Victor, a dedicated cybersecurity student with a
            passion for digital security, ethical hacking, and protecting systems
            from threats. Currently learning network security, cryptography, and
            cyber defence.
          </Text>

          {/* A thin horizontal line to separate the bio from the badges */}
          <View style={styles.divider} />

          {/* ── SKILL BADGES ──────────────────────────────────────────
              I loop through the 'badges' array above and render each one
              as a small rounded pill. The .map() method means "for each
              item in the list, do this". */}
          <View style={styles.badgeRow}>
            {badges.map((b) => (
              <View key={b} style={styles.badge}>
                <Text style={styles.badgeText}>{b}</Text>
              </View>
            ))}
          </View>

        </View>

        {/* ── INFO GRID ───────────────────────────────────────────────
            Same idea as badges — I loop through 'infoItems' and render
            each one as a small card showing an icon, label, and value. */}
        <View style={styles.grid}>
          {infoItems.map((item) => (
            <View key={item.label} style={styles.infoCard}>
              <Text style={styles.infoIcon}>{item.icon}</Text>
              <Text style={styles.infoLabel}>{item.label}</Text>
              <Text style={styles.infoValue}>{item.value}</Text>
            </View>
          ))}
        </View>

        {/* ── FOOTER ──────────────────────────────────────────────────
            A small credit line at the very bottom of the page. */}
        <Text style={styles.footer}>© 2026 Abiodun Victor</Text>

      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ─────────────────────────────────────────────────────────
// StyleSheet.create() is React Native's version of CSS.
// Instead of class names, I use JavaScript objects with camelCase property names.
// e.g. "background-color" in CSS becomes "backgroundColor" here.
const styles = StyleSheet.create({

  // The root container — fills the whole screen with the dark background
  safe: {
    flex: 1,              // "Take up all available space"
    backgroundColor: BG,
  },

  // The inner scroll container — centers everything and adds spacing
  scroll: {
    alignItems: 'center',       // Centers children horizontally
    paddingHorizontal: 20,      // Left and right breathing room
    paddingBottom: 40,          // Space at the bottom so content isn't cramped
    paddingTop: 32,             // Space at the top
    gap: 24,                    // Adds equal spacing between each section
  },

  // ── Avatar Styles ──
  avatarRing: {
    width: 120,
    height: 120,
    borderRadius: 60,           // Makes it a perfect circle (half of width/height)
    padding: 4,                 // Creates the "ring" gap between border and inner circle
    backgroundColor: ACCENT2,  // Purple ring color
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: '#1a0e2e', // Very dark purple inside the ring
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 40,
    fontWeight: '900',  // Extra bold
    color: ACCENT,      // Cyan initials
    letterSpacing: -1,  // Brings the letters slightly closer together
  },

  // ── Main Card Styles ──
  card: {
    width: '100%',
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 20,   // Rounded corners
    padding: 24,
    alignItems: 'center',
    gap: 12,            // Space between each child inside the card
  },
  name: {
    fontSize: 26,
    fontWeight: '900',
    color: ACCENT,
    textAlign: 'center',
  },
  tagWrap: {
    backgroundColor: 'rgba(0,200,255,0.1)', // Transparent cyan background
    borderWidth: 1,
    borderColor: 'rgba(0,200,255,0.25)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  tag: {
    color: ACCENT,
    fontSize: 13,
    fontWeight: '600',
  },
  bio: {
    color: MUTED,       // Grey — it's supporting text, not the focus
    fontSize: 14,
    lineHeight: 22,     // Space between lines for readability
    textAlign: 'center',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: BORDER, // A thin horizontal separator line
  },
  badgeRow: {
    flexDirection: 'row',   // Arrange badges side by side
    flexWrap: 'wrap',       // Wrap to the next line if there's no space
    justifyContent: 'center',
    gap: 8,
  },
  badge: {
    backgroundColor: 'rgba(123,94,167,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(123,94,167,0.3)',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  badgeText: {
    color: '#c2a8e8', // Light purple text
    fontSize: 12,
    fontWeight: '500',
  },

  // ── Info Grid Styles ──
  grid: {
    flexDirection: 'row',   // Lay cards side by side
    flexWrap: 'wrap',       // Wrap into 2 columns
    gap: 12,
    width: '100%',
  },
  infoCard: {
    flex: 1,
    minWidth: '45%',        // Each card takes roughly half the row
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    padding: 16,
    gap: 4,
  },
  infoIcon: {
    fontSize: 22,
    marginBottom: 4,
  },
  infoLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: MUTED,
    textTransform: 'uppercase', // Makes label text all-caps
    letterSpacing: 0.8,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: TEXT,
  },

  // ── Footer ──
  footer: {
    fontSize: 12,
    color: MUTED,
    opacity: 0.6, // Makes it very subtle — it's just a credit line
  },
});
