# Raíces Accesorios

Aplicación Web Progresiva para explorar accesorios artesanales mexicanos. Proyecto escolar desarrollado con Expo, React Native Web, Expo Router y TypeScript.

## Características

- Diseño adaptable para dispositivos móviles y escritorio.
- Catálogo funcional que consulta una API pública de productos.
- Precios mostrados como referencia en pesos mexicanos.
- Estados de carga, error y reintento para la consulta del catálogo.
- Manifest, iconos y Service Worker para instalación como PWA y disponibilidad básica sin conexión.

## Ejecutar localmente

```bash
npm install
npx expo start --web
```

Abre la dirección que indique Expo, normalmente `http://localhost:8081`.

## API utilizada

El catálogo consulta [DummyJSON Products](https://dummyjson.com/docs/products), una API pública de demostración. No se utilizan cuentas, pagos ni base de datos.

## Verificación PWA

En Chrome o Edge, abre las herramientas de desarrollo y revisa **Application → Service Workers**. Ahí debe mostrarse activo `sw.js`; desde la barra de direcciones también estará disponible la opción de instalar la aplicación.
