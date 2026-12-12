import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { MOCK_PRODUCTS } from '../data/mockProducts';
import { generateOrderId } from '../utils/formatters';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  PRODUCTS: 'flipmart_products_v1',
  CART: 'flipmart_cart_v1',
  SAVED: 'flipmart_saved_v1',
  WISHLIST: 'flipmart_wishlist_v1',
  USER: 'flipmart_user_v1',
  ADDRESSES: 'flipmart_addresses_v1',
  SELECTED_ADDR: 'flipmart_selected_addr_v1',
  ORDERS: 'flipmart_orders_v1',
  REVIEWS: 'flipmart_reviews_v1',
  RECENTLY_VIEWED: 'flipmart_recent_v1',
  INIT: 'flipmart_init_v1',
};

const DEFAULT_USER = {
  isLoggedIn: true,
  name: 'Aarav Sharma',
  phone: '+91 98765 43210',
  email: 'aarav.sharma@nexora.in',
};

const DEFAULT_ADDRESSES = [
  {
    id: 'addr-1',
    name: 'Aarav Sharma',
    phone: '+91 98765 43210',
    pincode: '560038',
    locality: 'HAL 2nd Stage, Indiranagar',
    addressLine: '42, Indiranagar 100 Feet Rd',
    city: 'Bengaluru',
    state: 'Karnataka',
    type: 'HOME',
  },
  {
    id: 'addr-2',
    name: 'Aarav Sharma',
    phone: '+91 98765 43210',
    pincode: '560103',
    locality: 'Outer Ring Road, Bellandur',
    addressLine: 'Embassy TechVillage, Tower B, Floor 4',
    city: 'Bengaluru',
    state: 'Karnataka',
    type: 'WORK',
  },
];

const DEFAULT_ORDERS = [
  {
    id: 'OD43298104721',
    createdAt: '2026-12-05T10:14:00.000Z',
    status: 'Out for Delivery',
    paymentMethod: 'UPI (aarav@okaxis)',
    address: DEFAULT_ADDRESSES[0],
    items: [
      {
        productId: 'mob-pixel-9-pro',
        title: 'Pixel 9 Pro 5G (Obsidian, 256 GB)',
        image: MOCK_PRODUCTS[0].images[0],
        price: 24999,
        mrp: 29999,
        color: 'Obsidian',
        variant: '256 GB',
        seller: 'SuperComNet',
        qty: 1,
      },
    ],
    totalAmount: 24999,
    totalMrp: 29999,
    totalSavings: 5000,
    timeline: {
      confirmed: 'Dec 5, 10:14 AM',
      shipped: 'Dec 6, 06:42 PM',
      outForDelivery: 'Dec 7, 08:30 AM',
      delivered: 'Expected Today by 8:00 PM',
    },
    review: null,
  },
  {
    id: 'OD43297551908',
    createdAt: '2026-11-24T14:22:00.000Z',
    status: 'Delivered',
    paymentMethod: 'HDFC Credit Card',
    address: DEFAULT_ADDRESSES[0],
    items: [
      {
        productId: 'elec-sony-xm5',
        title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
        image: MOCK_PRODUCTS[5].images[0],
        price: 21990,
        mrp: 34990,
        color: 'Midnight Black',
        variant: 'Standard ANC',
        seller: 'RetailNet',
        qty: 1,
      },
    ],
    totalAmount: 21990,
    totalMrp: 34990,
    totalSavings: 13000,
    timeline: {
      confirmed: 'Nov 24, 02:22 PM',
      shipped: 'Nov 25, 09:10 AM',
      outForDelivery: 'Nov 26, 07:45 AM',
      delivered: 'Nov 26, 03:18 PM',
    },
    review: {
      rating: 5,
      comment: 'Incredible noise cancellation on flights and daily metro commutes!',
      createdAt: '2026-11-27T11:00:00.000Z',
    },
  },
];

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const isInitialized = Boolean(localStorage.getItem(STORAGE_KEYS.INIT));

  const [products, setProducts] = useState(() => {
    const stored = readStorage(STORAGE_KEYS.PRODUCTS, null);
    if (stored && Array.isArray(stored) && stored.length > 0) {
      const mockMap = new Map(MOCK_PRODUCTS.map((p) => [p.id, p]));
      const customProducts = stored.filter((p) => !mockMap.has(p.id));
      return [...customProducts, ...MOCK_PRODUCTS];
    }
    return MOCK_PRODUCTS;
  });

  const [cart, setCart] = useState(() => {
    if (!isInitialized) {
      return [
        {
          cartItemId: 'mob-pixel-9-pro__Obsidian__256 GB',
          productId: 'mob-pixel-9-pro',
          title: MOCK_PRODUCTS[0].title,
          image: MOCK_PRODUCTS[0].images[0],
          price: MOCK_PRODUCTS[0].price,
          mrp: MOCK_PRODUCTS[0].mrp,
          seller: MOCK_PRODUCTS[0].seller,
          color: 'Obsidian',
          variant: '256 GB',
          qty: 1,
        },
      ];
    }
    return readStorage(STORAGE_KEYS.CART, []);
  });

  const [savedForLater, setSavedForLater] = useState(() => readStorage(STORAGE_KEYS.SAVED, []));
  const [wishlist, setWishlist] = useState(() =>
    !isInitialized ? ['mob-galaxy-s24', 'elec-sony-xm5'] : readStorage(STORAGE_KEYS.WISHLIST, [])
  );
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.USER, DEFAULT_USER));
  const [addresses, setAddresses] = useState(() => readStorage(STORAGE_KEYS.ADDRESSES, DEFAULT_ADDRESSES));
  const [selectedAddressId, setSelectedAddressId] = useState(() =>
    readStorage(STORAGE_KEYS.SELECTED_ADDR, DEFAULT_ADDRESSES[0].id)
  );
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS));
  const [reviews, setReviews] = useState(() => readStorage(STORAGE_KEYS.REVIEWS, {}));
  const [recentlyViewed, setRecentlyViewed] = useState(() =>
    readStorage(STORAGE_KEYS.RECENTLY_VIEWED, ['mob-pixel-9-pro', 'elec-sony-xm5', 'fash-aerostride-shoes', 'elec-rog-strix-g16', 'mob-iphone-15'])
  );

  const [toasts, setToasts] = useState([]);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => {
    if (!isInitialized) {
      localStorage.setItem(STORAGE_KEYS.INIT, 'true');
    }
  }, [isInitialized]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(savedForLater));
  }, [savedForLater]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ADDRESSES, JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SELECTED_ADDR, JSON.stringify(selectedAddressId));
  }, [selectedAddressId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RECENTLY_VIEWED, JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const trackView = useCallback((productId) => {
    if (!productId) return;
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 10);
    });
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToCart = useCallback(
    (product, options = {}) => {
      const color = options.color || product.colors?.[0]?.name || 'Default';
      const variant = options.variant || product.variants?.[0] || 'Standard';
      const qtyToAdd = options.qty || 1;
      const cartItemId = `${product.id}__${color}__${variant}`;
      const matchedColorObj = product.colors?.find((c) => c.name === color);
      const itemImage = matchedColorObj?.image || product.images?.[0] || '';

      setCart((prev) => {
        const existing = prev.find((item) => item.cartItemId === cartItemId);
        if (existing) {
          return prev.map((item) =>
            item.cartItemId === cartItemId
              ? { ...item, qty: Math.min(10, item.qty + qtyToAdd) }
              : item
          );
        }
        return [
          ...prev,
          {
            cartItemId,
            productId: product.id,
            title: product.title,
            image: itemImage,
            price: product.price,
            mrp: product.mrp,
            seller: product.seller,
            color,
            variant,
            qty: qtyToAdd,
          },
        ];
      });

      if (!options.silent) {
        showToast(`${product.shortTitle || product.title} added to Cart`);
      }
    },
    [showToast]
  );

  const updateCartQty = useCallback((cartItemId, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId
          ? { ...item, qty: Math.max(1, Math.min(10, item.qty + delta)) }
          : item
      )
    );
  }, []);

  const removeFromCart = useCallback(
    (cartItemId) => {
      setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
      showToast('Item removed from Cart', 'info');
    },
    [showToast]
  );

  const saveForLater = useCallback(
    (cartItemId) => {
      setCart((prev) => {
        const target = prev.find((i) => i.cartItemId === cartItemId);
        if (target) {
          setSavedForLater((s) => {
            if (s.some((x) => x.cartItemId === cartItemId)) return s;
            return [target, ...s];
          });
          showToast('Saved for later', 'info');
        }
        return prev.filter((i) => i.cartItemId !== cartItemId);
      });
    },
    [showToast]
  );

  const moveToCart = useCallback(
    (cartItemId) => {
      setSavedForLater((prev) => {
        const target = prev.find((i) => i.cartItemId === cartItemId);
        if (target) {
          setCart((c) => {
            if (c.some((x) => x.cartItemId === cartItemId)) return c;
            return [...c, target];
          });
          showToast('Moved to Cart');
        }
        return prev.filter((i) => i.cartItemId !== cartItemId);
      });
    },
    [showToast]
  );

  const removeSavedItem = useCallback((cartItemId) => {
    setSavedForLater((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
  }, []);

  const toggleWishlist = useCallback(
    (productId, title = 'Item') => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(`Removed ${title} from Wishlist`, 'info');
          return prev.filter((id) => id !== productId);
        } else {
          showToast(`Added ${title} to Wishlist`);
          return [...prev, productId];
        }
      });
    },
    [showToast]
  );

  const loginUser = useCallback(
    ({ name, phone, email }) => {
      setUser({
        isLoggedIn: true,
        name: name?.trim() || 'Nexora Shopper',
        phone: phone?.trim() || '+91 98765 43210',
        email: email?.trim() || 'shopper@nexora.in',
      });
      setLoginModalOpen(false);
      showToast(`Welcome back, ${name?.trim() || 'Shopper'}!`);
    },
    [showToast]
  );

  const logoutUser = useCallback(() => {
    setUser((prev) => ({ ...prev, isLoggedIn: false }));
    showToast('Logged out successfully', 'info');
  }, [showToast]);

  const addAddress = useCallback(
    (newAddr) => {
      const addrObj = {
        ...newAddr,
        id: 'addr-' + Date.now(),
      };
      setAddresses((prev) => [addrObj, ...prev]);
      setSelectedAddressId(addrObj.id);
      showToast('Delivery address saved');
      return addrObj;
    },
    [showToast]
  );

  const placeOrder = useCallback(
    ({ items, address, paymentMethod }) => {
      const totalMrp = items.reduce((acc, item) => acc + item.mrp * item.qty, 0);
      const totalAmount = items.reduce((acc, item) => acc + item.price * item.qty, 0);
      const totalSavings = Math.max(0, totalMrp - totalAmount);
      const nowStr = new Date().toLocaleString('en-IN', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });

      const order = {
        id: generateOrderId(),
        createdAt: new Date().toISOString(),
        status: 'Order Confirmed',
        paymentMethod,
        address,
        items,
        totalAmount,
        totalMrp,
        totalSavings,
        timeline: {
          confirmed: nowStr,
          shipped: 'Expected Tomorrow',
          outForDelivery: 'Pending',
          delivered: 'Expected in 2 days',
        },
        review: null,
      };

      setOrders((prev) => [order, ...prev]);
      setCart([]);
      showToast(`Order #${order.id} placed successfully!`);
      return order;
    },
    [showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId, newStatus) => {
      const nowStr = new Date().toLocaleString('en-IN', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== orderId) return o;
          const nextTimeline = { ...o.timeline };
          if (newStatus === 'Shipped') nextTimeline.shipped = nowStr;
          if (newStatus === 'Out for Delivery') {
            if (nextTimeline.shipped.startsWith('Expected')) nextTimeline.shipped = nowStr;
            nextTimeline.outForDelivery = nowStr;
          }
          if (newStatus === 'Delivered') {
            if (nextTimeline.shipped.startsWith('Expected')) nextTimeline.shipped = nowStr;
            if (nextTimeline.outForDelivery === 'Pending') nextTimeline.outForDelivery = nowStr;
            nextTimeline.delivered = nowStr;
          }
          return { ...o, status: newStatus, timeline: nextTimeline };
        })
      );
      showToast(`Order #${orderId} updated to "${newStatus}"`);
    },
    [showToast]
  );

  const addProductReview = useCallback(
    (productId, { rating, title, comment, photos = [] }) => {
      const reviewObj = {
        id: 'rev-' + Date.now(),
        rating,
        title: title?.trim() || 'Great Purchase!',
        comment: comment?.trim() || 'Loved the quality and fast Nexora delivery.',
        photos,
        author: user.name || 'Verified Buyer',
        city: addresses[0]?.city || 'Bengaluru',
        helpful: 1,
        unhelpful: 0,
        date: 'Just now',
        createdAt: new Date().toISOString(),
      };
      setReviews((prev) => ({
        ...prev,
        [productId]: [reviewObj, ...(prev[productId] || [])],
      }));
      showToast('Thank you! Your review & photos have been posted.');
    },
    [showToast, user.name, addresses]
  );

  const submitOrderReview = useCallback(
    (orderId, productId, rating, comment) => {
      const reviewObj = {
        rating,
        comment,
        author: user.name || 'Verified Buyer',
        createdAt: new Date().toISOString(),
      };
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, review: reviewObj } : o))
      );
      if (productId) {
        setReviews((prev) => ({
          ...prev,
          [productId]: [reviewObj, ...(prev[productId] || [])],
        }));
      }
      showToast('Thank you! Your 5-star review has been published.');
    },
    [showToast, user.name]
  );

  const addProduct = useCallback(
    (productInput) => {
      const price = Number(productInput.price);
      const mrp = Number(productInput.mrp);
      const discountPercent =
        mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

      const newProduct = {
        id: 'prod-' + Date.now(),
        title: productInput.title.trim(),
        shortTitle: productInput.title.trim().slice(0, 32),
        brand: productInput.brand.trim() || 'Nexora Assure',
        category: productInput.category || 'Electronics',
        price,
        mrp,
        discountPercent,
        rating: 4.5,
        ratingsCount: 120,
        reviewsCount: 18,
        seller: productInput.seller?.trim() || 'SuperComNet',
        inStock: true,
        isNew: true,
        popularity: 90,
        images: [
          productInput.image?.trim() ||
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
        ],
        colors: [
          {
            name: productInput.color?.trim() || 'Classic Black',
            hex: '#1F2937',
            image:
              productInput.image?.trim() ||
              'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
          },
        ],
        variantLabel: 'Option',
        variants: [productInput.variant?.trim() || 'Standard'],
        highlights: productInput.highlights
          ? productInput.highlights.split('\n').map((s) => s.trim()).filter(Boolean)
          : ['1 Year Brand Warranty', '7 Days Service Center Replacement', 'Nexora Assured Quality'],
        bankOffers: [
          'Bank Offer: 10% instant discount on HDFC Bank Credit Card EMI transactions.',
          'Bank Offer: 5% Unlimited Cashback on Nexora Axis Bank Credit Card.',
        ],
        specs: [
          { label: 'Brand', value: productInput.brand.trim() || 'Nexora Assure' },
          { label: 'Category', value: productInput.category || 'Electronics' },
          { label: 'Model Number', value: 'FM-' + Math.floor(1000 + Math.random() * 9000), mono: true },
        ],
      };

      setProducts((prev) => [newProduct, ...prev]);
      showToast(`"${newProduct.shortTitle}" published to catalog!`);
      return newProduct;
    },
    [showToast]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        cartCount,
        savedForLater,
        wishlist,
        user,
        addresses,
        selectedAddressId,
        setSelectedAddressId,
        orders,
        reviews,
        recentlyViewed,
        trackView,
        toasts,
        loginModalOpen,
        setLoginModalOpen,
        showToast,
        dismissToast,
        addToCart,
        updateCartQty,
        removeFromCart,
        saveForLater,
        moveToCart,
        removeSavedItem,
        toggleWishlist,
        loginUser,
        logoutUser,
        addAddress,
        placeOrder,
        updateOrderStatus,
        submitOrderReview,
        addProductReview,
        addProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
