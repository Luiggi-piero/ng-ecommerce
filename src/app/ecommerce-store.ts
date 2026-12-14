import { computed, inject } from '@angular/core';
import {
  patchState,
  signalMethod,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { produce } from 'immer';
import { CartItem } from './models/cart';
import { Product } from './models/product';
import { Toaster } from './services/toaster';

export type EcommerceState = {
  products: Product[];
  category: string; // Categoria seleccionada
  whishListItems: Product[]; // Lista de deseos
  cartItems: CartItem[]; // Articulos del carrito
};

export const EcommerceStore = signalStore(
  {
    providedIn: 'root', // Almacen proporcionado a nivel global, una sola instancia para toda la app
  },

  // ######## Define el estado inicial
  withState({
    products: [
      {
        id: 'p-001',
        name: 'Auriculares Bluetooth Pro',
        description:
          'Auriculares inalámbricos con cancelación de ruido activa y 30 horas de batería.',
        price: 129.99,
        imageUrl: 'https://picsum.photos/seed/p001/400/400',
        rating: 4.6,
        reviewCount: 1284,
        inStock: true,
        category: 'Accessories',
      },
      {
        id: 'p-002',
        name: 'Smartwatch Fit Series 5',
        description:
          'Reloj inteligente con GPS, monitor cardíaco y resistencia al agua de 50 metros.',
        price: 199.0,
        imageUrl: 'https://picsum.photos/seed/p002/400/400',
        rating: 4.4,
        reviewCount: 862,
        inStock: true,
        category: 'Electronics',
      },
      {
        id: 'p-003',
        name: 'Teclado Mecánico RGB',
        description: 'Teclado mecánico con switches rojos, retroiluminación RGB y diseño compacto.',
        price: 89.5,
        imageUrl: 'https://picsum.photos/seed/p003/400/400',
        rating: 4.7,
        reviewCount: 2310,
        inStock: true,
        category: 'Computing',
      },
      {
        id: 'p-004',
        name: 'Mouse Ergonómico Inalámbrico',
        description:
          'Mouse vertical ergonómico con sensor de 4000 DPI y conexión dual Bluetooth/USB.',
        price: 45.9,
        imageUrl: 'https://picsum.photos/seed/p004/400/400',
        rating: 4.3,
        reviewCount: 547,
        inStock: false,
        category: 'Computing',
      },
      {
        id: 'p-005',
        name: 'Monitor 27" 4K UHD',
        description: 'Monitor IPS de 27 pulgadas con resolución 4K, HDR10 y 60 Hz.',
        price: 349.99,
        imageUrl: 'https://picsum.photos/seed/p005/400/400',
        rating: 4.8,
        reviewCount: 976,
        inStock: true,
        category: 'Computing',
      },
      {
        id: 'p-006',
        name: 'Zapatillas Running Aero',
        description: 'Zapatillas ligeras con amortiguación reactiva y malla transpirable.',
        price: 94.0,
        imageUrl: 'https://picsum.photos/seed/p006/400/400',
        rating: 4.5,
        reviewCount: 1530,
        inStock: true,
        category: 'Sports',
      },
      {
        id: 'p-007',
        name: 'Mochila Urbana Impermeable',
        description: 'Mochila de 25 L con compartimento acolchado para laptop de hasta 15.6".',
        price: 59.9,
        imageUrl: 'https://picsum.photos/seed/p007/400/400',
        rating: 4.6,
        reviewCount: 718,
        inStock: true,
        category: 'Accessories',
      },
      {
        id: 'p-008',
        name: 'Botella Térmica 750 ml',
        description: 'Botella de acero inoxidable que mantiene el frío 24 h y el calor 12 h.',
        price: 24.99,
        imageUrl: 'https://picsum.photos/seed/p008/400/400',
        rating: 4.7,
        reviewCount: 3402,
        inStock: true,
        category: 'Home',
      },
      {
        id: 'p-009',
        name: 'Cafetera Espresso Compacta',
        description: 'Cafetera con bomba de 15 bares, vaporizador de leche y depósito de 1.2 L.',
        price: 159.0,
        imageUrl: 'https://picsum.photos/seed/p009/400/400',
        rating: 4.2,
        reviewCount: 389,
        inStock: true,
        category: 'Home',
      },
      {
        id: 'p-010',
        name: 'Lámpara LED de Escritorio',
        description: 'Lámpara regulable con 5 niveles de brillo, carga USB y luz anti-fatiga.',
        price: 32.5,
        imageUrl: 'https://picsum.photos/seed/p010/400/400',
        rating: 4.4,
        reviewCount: 623,
        inStock: true,
        category: 'Home',
      },
      {
        id: 'p-011',
        name: 'Parlante Bluetooth Portátil',
        description: 'Parlante resistente al agua IPX7 con sonido 360° y 12 horas de autonomía.',
        price: 69.99,
        imageUrl: 'https://picsum.photos/seed/p011/400/400',
        rating: 4.5,
        reviewCount: 1875,
        inStock: true,
        category: 'Electronics',
      },
      {
        id: 'p-012',
        name: 'Tablet 10.5" 128 GB',
        description: 'Tablet con pantalla Full HD, procesador octa-core y batería de 8000 mAh.',
        price: 279.0,
        imageUrl: 'https://picsum.photos/seed/p012/400/400',
        rating: 4.3,
        reviewCount: 504,
        inStock: false,
        category: 'Electronics',
      },
      {
        id: 'p-013',
        name: 'Set de Mancuernas Ajustables',
        description: 'Par de mancuernas ajustables de 2 a 24 kg con sistema de cambio rápido.',
        price: 219.0,
        imageUrl: 'https://picsum.photos/seed/p013/400/400',
        rating: 4.8,
        reviewCount: 431,
        inStock: true,
        category: 'Sports',
      },
      {
        id: 'p-014',
        name: 'Esterilla de Yoga Antideslizante',
        description: 'Esterilla de 6 mm de grosor en material ecológico con correa de transporte.',
        price: 27.9,
        imageUrl: 'https://picsum.photos/seed/p014/400/400',
        rating: 4.6,
        reviewCount: 1120,
        inStock: true,
        category: 'Sports',
      },
      {
        id: 'p-015',
        name: 'Gafas de Sol Polarizadas',
        description: 'Gafas con protección UV400 y montura ligera de acetato.',
        price: 54.0,
        imageUrl: 'https://picsum.photos/seed/p015/400/400',
        rating: 4.1,
        reviewCount: 296,
        inStock: true,
        category: 'Accessories',
      },
      {
        id: 'p-016',
        name: 'Cartera de Cuero con RFID',
        description: 'Cartera slim de cuero genuino con bloqueo RFID y 8 ranuras para tarjetas.',
        price: 38.75,
        imageUrl: 'https://picsum.photos/seed/p016/400/400',
        rating: 4.5,
        reviewCount: 652,
        inStock: true,
        category: 'Accessories',
      },
      {
        id: 'p-017',
        name: 'Webcam Full HD 1080p',
        description: 'Webcam con micrófono integrado, enfoque automático y corrección de luz.',
        price: 49.99,
        imageUrl: 'https://picsum.photos/seed/p017/400/400',
        rating: 4.2,
        reviewCount: 918,
        inStock: true,
        category: 'Computing',
      },
      {
        id: 'p-018',
        name: 'Disco SSD Externo 1 TB',
        description: 'SSD portátil USB-C con velocidades de lectura de hasta 1050 MB/s.',
        price: 109.0,
        imageUrl: 'https://picsum.photos/seed/p018/400/400',
        rating: 4.7,
        reviewCount: 1467,
        inStock: true,
        category: 'Computing',
      },
      {
        id: 'p-019',
        name: 'Aspiradora Robot Inteligente',
        description: 'Robot aspirador con mapeo láser, control por app y succión de 3000 Pa.',
        price: 299.0,
        imageUrl: 'https://picsum.photos/seed/p019/400/400',
        rating: 4.4,
        reviewCount: 743,
        inStock: false,
        category: 'Home',
      },
      {
        id: 'p-020',
        name: 'Juego de Sábanas de Algodón',
        description: 'Set de sábanas de algodón percal 300 hilos, tamaño queen, 4 piezas.',
        price: 64.9,
        imageUrl: 'https://picsum.photos/seed/p020/400/400',
        rating: 4.6,
        reviewCount: 1089,
        inStock: true,
        category: 'Home',
      },
    ],
    category: 'all',
    whishListItems: [],
    cartItems: [],
  } as EcommerceState),

  // ######### Genera un nuevo estado(filteredProducts y wishlistCount) a partir de otro
  withComputed(({ category, products, whishListItems, cartItems }) => ({
    filteredProducts: computed(() => {
      return category() === 'all'
        ? products()
        : products().filter((p) => p.category.toLowerCase() === category().toLowerCase());
    }),

    wishlistCount: computed(() => whishListItems().length),
    cartCount: computed(() => cartItems().reduce((acc, item) => acc + item.quantity, 0)),
  })),

  // ######### Métodos para modificar el estado: 'setCategory' y otros más...
  withMethods((store, toaster = inject(Toaster)) => ({
    setCategory: signalMethod<string>((category: string) => {
      patchState(store, { category }); // actualiza solo la propiedad 'category' de 'store'
    }),

    addToWishlist: (product: Product) => {
      // updatedWishlistItems : objeto inmutable, representa el nuevo valor del estado 'whishListItems'
      // produce(valor_actual, funcion_para_modificar_valor_actual)
      // draft : copia de valor_actual, se puede modificar
      const updatedWishlistItems = produce(store.whishListItems(), (draft) => {
        if (!draft.find((p) => p.id === product.id)) {
          draft.push(product);
        }
      });

      patchState(store, { whishListItems: updatedWishlistItems }); // actualiza solo la propiedad 'whishListItems' de 'store'
      toaster.success('Product added to wishlist');
    },

    removeFromWishlist: (product: Product) => {
      patchState(store, {
        whishListItems: store.whishListItems().filter((p) => p.id !== product.id),
      });
      toaster.success('Product removed from wishlist');
    },

    clearWishlist: () => {
      patchState(store, { whishListItems: [] });
    },

    addTocart: (product: Product, quantity = 1) => {
      const existingItemIndex = store.cartItems().findIndex((i) => i.product.id == product.id);

      const updatedCartItems = produce(store.cartItems(), (draft) => {
        if (existingItemIndex !== -1) {
          draft[existingItemIndex].quantity += quantity;
          return;
        }
        // No esta en el carrito, lo agregamos
        draft.push({ product, quantity });
      });

      patchState(store, { cartItems: updatedCartItems }); // parchamos/actualizamos el estado
      toaster.success(
        existingItemIndex >= 0 ? 'Product   added again' : 'Product added to the cart',
      );
    },

    // Modifica la cantidad de productos del carrito
    setItemQuantity(params: { productId: string; quantity: number }) {
      const index = store.cartItems().findIndex((c) => c.product.id === params.productId);
      const updated = produce(store.cartItems(), (draft) => {
        draft[index].quantity = params.quantity;
      });

      patchState(store, { cartItems: updated });
    },

    addAllWishlistToCart: () => {
      const updatedCartItems = produce(store.cartItems(), (draft) => {
        store.whishListItems().forEach((p) => {
          // el producto de la lista de deseos no esta en el carrito
          if (!draft.find((c) => c.product.id === p.id)) {
            draft.push({ product: p, quantity: 1 });
          }
        });
      });

      patchState(store, { cartItems: updatedCartItems, whishListItems: [] });
    },

    moveToWishlist: (product: Product) => {
      const updatedCartItems = store.cartItems().filter((p) => p.product.id !== product.id);
      const updatedWishlistItems = produce(store.whishListItems(), (draft) => {
        if (!draft.find((p) => p.id === product.id)) {
          draft.push(product);
        }
      });

      patchState(store, { cartItems: updatedCartItems, whishListItems: updatedWishlistItems });
    },

    removeFromCart: (product: Product) => {
      patchState(store, {
        cartItems: store.cartItems().filter((p) => p.product.id !== product.id),
      });
    },
  })),
);
