import { router, usePathname, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const navigation: { label: string; href?: Href }[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Catálogo', href: '/catalogo' },
  { label: 'Mis apartados' },
  { label: 'Nosotros' },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <View style={styles.header}>
      <Pressable accessibilityRole="link" onPress={() => router.push('/')}>
        <Text style={styles.brand}>Raíces</Text>
        <Text style={styles.brandDetail}>ACCESORIOS</Text>
      </Pressable>
      <View style={styles.nav}>
        {navigation.map((item) => {
          const isActive = item.href === pathname;
          return (
            <Pressable
              key={item.label}
              accessibilityRole="link"
              accessibilityState={{ disabled: !item.href, selected: isActive }}
              disabled={!item.href}
              onPress={() => item.href && router.push(item.href)}
              style={({ pressed }) => [styles.navItem, pressed && item.href && styles.pressed]}>
              <Text style={[styles.navText, isActive && styles.navActive, !item.href && styles.navDisabled]}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { minHeight: 82, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#E4D7C3' },
  brand: { color: '#49352B', fontSize: 29, lineHeight: 29, fontFamily: 'serif', fontWeight: '700', letterSpacing: -1 },
  brandDetail: { color: '#A6533C', fontSize: 9, fontWeight: '800', letterSpacing: 2.3, marginTop: 4 },
  nav: { flexDirection: 'row', alignItems: 'center', gap: 16, flexWrap: 'wrap', justifyContent: 'flex-end' },
  navItem: { paddingVertical: 8 },
  navText: { color: '#626B50', fontSize: 13, fontWeight: '600' },
  navActive: { color: '#A6533C', borderBottomWidth: 2, borderBottomColor: '#A6533C', paddingBottom: 4 },
  navDisabled: { opacity: 0.52 },
  pressed: { opacity: 0.7 },
});
