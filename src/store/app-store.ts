import { create } from 'zustand'

export type Page = 'home' | 'store' | 'product' | 'orders' | 'account' | 'login' | 'register' | 'forgot-password' | 'admin' | 'cart' | 'checkout' | 'affiliate'

interface AppState {
  currentPage: Page
  selectedProductId: string | null
  selectedCategory: string | null
  searchQuery: string
  isAdmin: boolean
  isAuthenticated: boolean
  user: { id: string; name: string; email: string; role: string } | null
  cart: { productId: string; quantity: number }[]
  language: 'ar' | 'en'

  navigate: (page: Page, productId?: string) => void
  setCategory: (category: string | null) => void
  setSearchQuery: (query: string) => void
  setAuth: (user: { id: string; name: string; email: string; role: string } | null) => void
  addToCart: (productId: string) => void
  removeFromCart: (productId: string) => void
  clearCart: () => void
  toggleLanguage: () => void
}

export const useAppStore = create<AppState>((set) => ({
  currentPage: 'home',
  selectedProductId: null,
  selectedCategory: null,
  searchQuery: '',
  isAdmin: false,
  isAuthenticated: false,
  user: null,
  cart: [],
  language: 'ar',

  navigate: (page, productId) => set({
    currentPage: page,
    selectedProductId: productId ?? null,
  }),

  setCategory: (category) => set({ selectedCategory: category, currentPage: 'store' }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  setAuth: (user) => set({
    user,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
  }),

  addToCart: (productId) => set((state) => {
    const existing = state.cart.find(i => i.productId === productId)
    if (existing) {
      return { cart: state.cart.map(i => i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i) }
    }
    return { cart: [...state.cart, { productId, quantity: 1 }] }
  }),

  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter(i => i.productId !== productId)
  })),

  clearCart: () => set({ cart: [] }),

  toggleLanguage: () => set((state) => ({
    language: state.language === 'ar' ? 'en' : 'ar'
  })),
}))
