import { createContext, useContext, useEffect, useMemo, useReducer, useState, useCallback } from 'react'
import { getProduct, finalPrice } from '../data/products.js'

const StoreContext = createContext(null)

const STORAGE_KEY = 'imoon-store-v1'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    // Corrupted storage must never crash the app — fall back to a clean state.
    return null
  }
}

const emptyState = {
  cart: [], // [{ productId, qty }]
  favorites: [], // [productId]
  user: null, // { name, email } when "logged in"
  orders: [], // [{ id, items, total, date }]
  comments: {}, // { [productId]: [{ id, name, text, date }] }
}

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...emptyState, ...action.payload }

    case 'ADD_TO_CART': {
      const { productId, qty = 1 } = action
      const existing = state.cart.find((i) => i.productId === productId)
      const cart = existing
        ? state.cart.map((i) =>
            i.productId === productId ? { ...i, qty: Math.min(i.qty + qty, 99) } : i,
          )
        : [...state.cart, { productId, qty }]
      return { ...state, cart }
    }

    case 'SET_QTY': {
      const { productId, qty } = action
      const cart =
        qty <= 0
          ? state.cart.filter((i) => i.productId !== productId)
          : state.cart.map((i) => (i.productId === productId ? { ...i, qty: Math.min(qty, 99) } : i))
      return { ...state, cart }
    }

    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((i) => i.productId !== action.productId) }

    case 'CLEAR_CART':
      return { ...state, cart: [] }

    case 'TOGGLE_FAVORITE': {
      const id = action.productId
      const favorites = state.favorites.includes(id)
        ? state.favorites.filter((f) => f !== id)
        : [...state.favorites, id]
      return { ...state, favorites }
    }

    case 'LOGIN':
      return { ...state, user: action.user }

    case 'LOGOUT':
      return { ...state, user: null }

    case 'PLACE_ORDER': {
      const order = action.order
      return { ...state, orders: [order, ...state.orders], cart: [] }
    }

    case 'ADD_COMMENT': {
      const { productId, comment } = action
      const list = state.comments[productId] || []
      return { ...state, comments: { ...state.comments, [productId]: [comment, ...list] } }
    }

    default:
      return state
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, emptyState)
  const [toasts, setToasts] = useState([])
  const [hydrated, setHydrated] = useState(false)

  // Hydrate from localStorage once on mount.
  useEffect(() => {
    const saved = loadState()
    if (saved) dispatch({ type: 'HYDRATE', payload: saved })
    setHydrated(true)
  }, [])

  // Persist on every change (after hydration, so we never clobber saved data).
  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Storage full or unavailable — keep the app usable in memory.
    }
  }, [state, hydrated])

  const toast = useCallback((message, tone = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, message, tone }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000)
  }, [])

  const value = useMemo(() => {
    // Derive cart lines with product data + line totals in one place.
    const cartLines = state.cart
      .map((line) => {
        const product = getProduct(line.productId)
        if (!product) return null
        const unit = finalPrice(product)
        return { ...line, product, unit, lineTotal: unit * line.qty }
      })
      .filter(Boolean)

    const cartCount = cartLines.reduce((n, l) => n + l.qty, 0)
    const cartTotal = cartLines.reduce((n, l) => n + l.lineTotal, 0)

    return {
      ...state,
      cartLines,
      cartCount,
      cartTotal,
      isFavorite: (id) => state.favorites.includes(id),
      addToCart: (productId, qty = 1, silent = false) => {
        dispatch({ type: 'ADD_TO_CART', productId, qty })
        if (!silent) toast('به سبد خرید اضافه شد')
      },
      setQty: (productId, qty) => dispatch({ type: 'SET_QTY', productId, qty }),
      removeFromCart: (productId) => dispatch({ type: 'REMOVE_FROM_CART', productId }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' }),
      toggleFavorite: (productId) => {
        dispatch({ type: 'TOGGLE_FAVORITE', productId })
        toast(state.favorites.includes(productId) ? 'از علاقه‌مندی‌ها حذف شد' : 'به علاقه‌مندی‌ها اضافه شد')
      },
      login: (user) => {
        dispatch({ type: 'LOGIN', user })
        toast(`خوش آمدید ${user.name}`)
      },
      logout: () => {
        dispatch({ type: 'LOGOUT' })
        toast('خارج شدید')
      },
      placeOrder: () => {
        if (cartLines.length === 0) return null
        const order = {
          id: `IM-${Date.now().toString(36).toUpperCase()}`,
          items: cartLines.map((l) => ({
            productId: l.product.id,
            name: l.product.name,
            qty: l.qty,
            unit: l.unit,
          })),
          total: cartTotal,
          date: new Date().toLocaleDateString('fa-IR'),
        }
        dispatch({ type: 'PLACE_ORDER', order })
        toast('سفارش شما ثبت شد')
        return order
      },
      addComment: (productId, { name, text }) => {
        const comment = {
          id: Date.now().toString(36),
          name,
          text,
          date: new Date().toLocaleDateString('fa-IR'),
        }
        dispatch({ type: 'ADD_COMMENT', productId, comment })
        toast('نظر شما ثبت شد')
      },
      toast,
      toasts,
    }
  }, [state, toasts, toast])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>')
  return ctx
}
