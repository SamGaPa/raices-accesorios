import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SiteHeader } from '@/components/site-header';

type ApiProduct = {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  thumbnail: string;
  brand?: string;
};

type ProductsResponse = { products: ApiProduct[] };

const API_URL =
  'https://dummyjson.com/products/category/womens-jewellery?limit=12&select=id,title,description,price,rating,thumbnail,brand';
const MXN_PER_USD = 18;

function formatPrice(priceInUsd: number) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(priceInUsd * MXN_PER_USD);
}

export default function CatalogScreen() {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('No fue posible consultar la colección.');

      const data = (await response.json()) as ProductsResponse;
      setProducts(data.products);
    } catch {
      setError('No pudimos cargar las piezas por ahora. Revisa tu conexión e inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
        <SiteHeader />

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>COLECCIÓN EN LÍNEA</Text>
          <Text style={styles.title}>Encuentra una pieza{`\n`}para llevar contigo</Text>
          <Text style={styles.description}>
            Una selección de accesorios consultada en tiempo real desde nuestra colección de demostración.
          </Text>
          <View style={styles.apiNotice}>
            <Text style={styles.apiNoticeText}>Catálogo conectado a API pública · Precios referenciales en MXN</Text>
          </View>
        </View>

        {isLoading && (
          <View style={styles.messageBox} accessibilityLiveRegion="polite">
            <ActivityIndicator color="#A6533C" size="large" />
            <Text style={styles.messageTitle}>Buscando piezas especiales…</Text>
            <Text style={styles.messageText}>Consultando el catálogo.</Text>
          </View>
        )}

        {!isLoading && error && (
          <View style={styles.messageBox} accessibilityLiveRegion="assertive">
            <Text style={styles.messageTitle}>La colección no está disponible</Text>
            <Text style={styles.messageText}>{error}</Text>
            <Pressable accessibilityRole="button" onPress={() => void loadProducts()} style={({ pressed }) => [styles.retryButton, pressed && styles.pressed]}>
              <Text style={styles.retryText}>Intentar nuevamente</Text>
            </Pressable>
          </View>
        )}

        {!isLoading && !error && (
          <>
            <View style={styles.resultsBar}>
              <Text style={styles.resultsTitle}>Piezas disponibles</Text>
              <Text style={styles.resultsCount}>{products.length} resultados</Text>
            </View>
            <View style={styles.productGrid}>
              {products.map((product) => (
                <View key={product.id} style={styles.productCard}>
                  <Image source={{ uri: product.thumbnail }} style={styles.productImage} resizeMode="cover" accessibilityLabel={product.title} />
                  <View style={styles.productInfo}>
                    <Text style={styles.productBrand}>{product.brand?.toUpperCase() ?? 'RAÍCES ACCESORIOS'}</Text>
                    <Text style={styles.productName} numberOfLines={2}>{product.title}</Text>
                    <Text style={styles.productDescription} numberOfLines={2}>{product.description}</Text>
                    <View style={styles.productBottom}>
                      <Text style={styles.productPrice}>{formatPrice(product.price)}</Text>
                      <Text style={styles.rating}>★ {product.rating.toFixed(1)}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerBrand}>Raíces Accesorios</Text>
          <Text style={styles.footerText}>Piezas que cuentan historias.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F1E5' },
  page: { width: '100%', maxWidth: 1220, alignSelf: 'center', paddingHorizontal: 24, paddingBottom: 44 },
  intro: { paddingTop: 58, paddingBottom: 34, maxWidth: 700 },
  eyebrow: { color: '#A6533C', fontWeight: '800', fontSize: 11, letterSpacing: 1.8 },
  title: { color: '#49352B', fontFamily: 'serif', fontSize: 47, lineHeight: 52, fontWeight: '700', letterSpacing: -1.1, marginTop: 12 },
  description: { color: '#626B50', fontSize: 16, lineHeight: 24, marginTop: 16, maxWidth: 600 },
  apiNotice: { alignSelf: 'flex-start', marginTop: 22, paddingHorizontal: 13, paddingVertical: 8, borderRadius: 20, backgroundColor: '#E9DEC8' },
  apiNoticeText: { color: '#626B50', fontSize: 11, fontWeight: '700' },
  resultsBar: { paddingVertical: 18, borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#E4D7C3', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  resultsTitle: { color: '#49352B', fontFamily: 'serif', fontSize: 25, fontWeight: '700' },
  resultsCount: { color: '#626B50', fontSize: 13, fontWeight: '700' },
  productGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 18, marginTop: 28 },
  productCard: { flexGrow: 1, flexBasis: 230, maxWidth: 286, borderRadius: 16, overflow: 'hidden', backgroundColor: '#FFFDF8', borderWidth: 1, borderColor: '#E9DECC' },
  productImage: { width: '100%', height: 220, backgroundColor: '#E9DEC8' },
  productInfo: { padding: 16 },
  productBrand: { color: '#A6533C', fontSize: 9, fontWeight: '800', letterSpacing: 1.1 },
  productName: { color: '#49352B', fontSize: 16, lineHeight: 21, fontWeight: '800', marginTop: 7, minHeight: 42 },
  productDescription: { color: '#626B50', fontSize: 12, lineHeight: 18, marginTop: 7, minHeight: 36 },
  productBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 },
  productPrice: { color: '#A6533C', fontSize: 15, fontWeight: '800' },
  rating: { color: '#626B50', fontSize: 12, fontWeight: '800' },
  messageBox: { minHeight: 260, borderRadius: 18, marginTop: 10, padding: 30, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFDF8', borderWidth: 1, borderColor: '#E9DECC' },
  messageTitle: { marginTop: 18, color: '#49352B', fontSize: 20, fontFamily: 'serif', fontWeight: '700', textAlign: 'center' },
  messageText: { marginTop: 8, color: '#626B50', fontSize: 14, lineHeight: 21, textAlign: 'center', maxWidth: 380 },
  retryButton: { marginTop: 22, backgroundColor: '#A6533C', paddingHorizontal: 18, paddingVertical: 12, borderRadius: 99 },
  retryText: { color: '#F7F1E5', fontSize: 13, fontWeight: '800' },
  pressed: { opacity: 0.75 },
  footer: { paddingTop: 56, alignItems: 'center', gap: 7 },
  footerBrand: { color: '#49352B', fontFamily: 'serif', fontSize: 21, fontWeight: '700' },
  footerText: { color: '#626B50', fontSize: 12 },
});
