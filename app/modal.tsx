import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function ModalScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About This App</Text>
      <Text style={styles.subtitle}>
        Built with Expo and React Native by Abiodun Victor.
      </Text>
      <Link href="/" dismissTo style={styles.link}>
        <Text style={styles.linkText}>Go to home screen</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#0d0f14',
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#00c8ff',
  },
  subtitle: {
    fontSize: 14,
    color: '#7a7f96',
    textAlign: 'center',
  },
  link: {
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: 'rgba(0,200,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(0,200,255,0.25)',
  },
  linkText: {
    color: '#00c8ff',
    fontSize: 14,
    fontWeight: '600',
  },
});
