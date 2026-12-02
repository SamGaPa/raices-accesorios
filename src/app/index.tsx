import { router } from 'expo-router';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SiteHeader } from '@/components/site-header';

const products = [
  { name: 'Aretes Sol de Barro', price: '$280 MXN', art: '☼', tone: '#D89A6A' },
  { name: 'Collar Tierra Viva', price: '$460 MXN', art: '◒', tone: '#C39B60' },
  { name: 'Pulsera Milpa', price: '$220 MXN', art: '❋', tone: '#7E8965' },
  { name: 'Anillo Cobre Lunar', price: '$190 MXN', art: '◉', tone: '#B96C50' },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
        <SiteHeader />

        <View style={styles.hero}>
          <View style={styles.heroCopy}>
            <Text style={styles.eyebrow}>HECHO A MANO · MÉXICO</Text>
            <Text style={styles.heroTitle}>Lleva contigo{`\n`}nuestras raíces</Text>
            <Text style={styles.heroSubtitle}>Accesorios artesanales que cuentan historias</Text>
            <Pressable accessibilityRole="link" onPress={() => router.push('/catalogo')} style={({ pressed }) => [styles.cta, pressed && styles.pressed]}>
              <Text style={styles.ctaText}>Explorar colección</Text>
              <Text style={styles.ctaArrow}>→</Text>
            </Pressable>
          </View>
          <View style={styles.heroArt} accessibilityLabel="Composición decorativa de accesorios artesanales">
            <View style={styles.sun} />
            <View style={styles.arch}>
              <Text style={styles.archMark}>✦</Text>
              <View style={styles.earringLeft} />
              <View style={styles.earringRight} />
            </View>
            <Text style={styles.artCaption}>BARRO · HILO · MEMORIA</Text>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionKicker}>SELECCIÓN ESPECIAL</Text>
            <Text style={styles.sectionTitle}>Piezas con historia</Text>
          </View>
          <Pressable accessibilityRole="link" onPress={() => router.push('/catalogo')}>
            <Text style={styles.allLink}>Ver colección →</Text>
          </Pressable>
        </View>

        <View style={styles.productGrid}>
          {products.map((product) => (
            <View key={product.name} style={styles.productCard}>
              <View style={[styles.productImage, { backgroundColor: product.tone }]}>
                <View style={styles.productGlow} />
                <Text style={styles.productArt}>{product.art}</Text>
                <Text style={styles.productLabel}>ARTESANAL</Text>
              </View>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productPrice}>{product.price}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.story}>
          <View style={styles.storyEmblem}><Text style={styles.storyEmblemText}>R</Text></View>
          <View style={styles.storyCopy}>
            <Text style={styles.storyKicker}>NUESTRAS MANOS, NUESTRA TIERRA</Text>
            <Text style={styles.storyTitle}>Cada pieza honra el tiempo de crear.</Text>
            <Text style={styles.storyText}>
              Celebramos el trabajo de artesanas y artesanos que transforman materiales, memoria y tradición en objetos para acompañar tu día a día.
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerBrand}>Raíces Accesorios</Text>
          <Text style={styles.footerText}>Diseñado con respeto por el origen.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F1E5' },
  page: { width: '100%', maxWidth: 1220, alignSelf: 'center', paddingHorizontal: 24, paddingBottom: 44 },
  hero: { minHeight: 440, marginTop: 28, padding: 32, borderRadius: 24, backgroundColor: '#49352B', overflow: 'hidden', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 24 },
  heroCopy: { flex: 1, minWidth: 245, zIndex: 2 },
  eyebrow: { color: '#E7C58C', fontWeight: '800', fontSize: 11, letterSpacing: 1.7, marginBottom: 18 },
  heroTitle: { color: '#F7F1E5', fontFamily: 'serif', fontSize: 52, lineHeight: 56, fontWeight: '700', letterSpacing: -1.2 },
  heroSubtitle: { color: '#E7DCCD', fontSize: 17, lineHeight: 25, marginTop: 18, maxWidth: 370 },
  cta: { marginTop: 28, backgroundColor: '#C39B60', borderRadius: 999, alignSelf: 'flex-start', paddingVertical: 14, paddingLeft: 22, paddingRight: 18, flexDirection: 'row', alignItems: 'center', gap: 18 },
  ctaText: { color: '#49352B', fontSize: 14, fontWeight: '800' }, ctaArrow: { color: '#49352B', fontSize: 21, lineHeight: 21 }, pressed: { opacity: 0.78 },
  heroArt: { flex: 1, minHeight: 310, minWidth: 245, justifyContent: 'center', alignItems: 'center', position: 'relative' },
  sun: { position: 'absolute', height: 255, width: 255, borderRadius: 140, backgroundColor: '#A6533C', opacity: 0.74 },
  arch: { width: 180, height: 224, borderTopLeftRadius: 100, borderTopRightRadius: 100, backgroundColor: '#F7F1E5', justifyContent: 'center', alignItems: 'center', shadowColor: '#1E150F', shadowOpacity: 0.25, shadowRadius: 20, elevation: 4 },
  archMark: { color: '#A6533C', fontSize: 36, position: 'absolute', top: 30 },
  earringLeft: { width: 38, height: 78, borderWidth: 8, borderColor: '#C39B60', borderRadius: 24, position: 'absolute', left: 39, bottom: 42 },
  earringRight: { width: 38, height: 78, borderWidth: 8, borderColor: '#626B50', borderRadius: 24, position: 'absolute', right: 39, bottom: 42 },
  artCaption: { color: '#E7C58C', fontSize: 9, fontWeight: '800', letterSpacing: 1.8, marginTop: 21 },
  sectionHeading: { marginTop: 68, flexDirection: 'row', justifyContent: 'space-between', gap: 16, alignItems: 'flex-end' },
  sectionKicker: { color: '#A6533C', fontSize: 10, letterSpacing: 1.8, fontWeight: '800' },
  sectionTitle: { color: '#49352B', fontSize: 35, lineHeight: 42, fontFamily: 'serif', fontWeight: '700', marginTop: 8 }, allLink: { color: '#626B50', fontSize: 13, fontWeight: '800', paddingBottom: 7 },
  productGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, marginTop: 28 },
  productCard: { flexGrow: 1, flexBasis: 200, maxWidth: 290, backgroundColor: '#FFFDF8', borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: '#E9DECC' },
  productImage: { height: 205, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }, productGlow: { width: 132, height: 132, borderRadius: 80, backgroundColor: '#F7F1E5', opacity: 0.35, position: 'absolute' },
  productArt: { color: '#F7F1E5', fontSize: 72, fontFamily: 'serif' }, productLabel: { color: '#F7F1E5', fontSize: 8, fontWeight: '800', letterSpacing: 1.4, position: 'absolute', bottom: 15 },
  productInfo: { padding: 16 }, productName: { color: '#49352B', fontSize: 15, fontWeight: '700' }, productPrice: { color: '#A6533C', fontSize: 13, fontWeight: '800', marginTop: 7 },
  story: { marginTop: 72, backgroundColor: '#E9DEC8', borderRadius: 20, padding: 32, flexDirection: 'row', flexWrap: 'wrap', gap: 28, alignItems: 'center' },
  storyEmblem: { width: 104, height: 104, borderWidth: 1, borderColor: '#A6533C', borderRadius: 52, justifyContent: 'center', alignItems: 'center' }, storyEmblemText: { color: '#A6533C', fontFamily: 'serif', fontSize: 58, fontWeight: '700' },
  storyCopy: { flex: 1 }, storyKicker: { color: '#A6533C', fontSize: 10, letterSpacing: 1.4, fontWeight: '800' }, storyTitle: { color: '#49352B', fontFamily: 'serif', fontWeight: '700', fontSize: 28, lineHeight: 34, marginTop: 8 }, storyText: { color: '#626B50', fontSize: 15, lineHeight: 23, marginTop: 10, maxWidth: 670 },
  footer: { paddingTop: 44, alignItems: 'center', gap: 7 }, footerBrand: { color: '#49352B', fontFamily: 'serif', fontSize: 21, fontWeight: '700' }, footerText: { color: '#626B50', fontSize: 12 },
});
