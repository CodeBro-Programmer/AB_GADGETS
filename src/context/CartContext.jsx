import { createContext, useContext, useEffect, useMemo, useState } from 'react'
const CartContext = createContext(null)
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => { try { return JSON.parse(localStorage.getItem('abg-cart') || '[]') } catch { return [] } })
  useEffect(() => { localStorage.setItem('abg-cart', JSON.stringify(items)) }, [items])
  const add = product => setItems(old => old.some(x => x.id === product.id) ? old.map(x => x.id === product.id ? { ...x, quantity: x.quantity + 1 } : x) : [...old, { ...product, quantity: 1 }])
  const update = (id, quantity) => setItems(old => old.map(x => x.id === id ? { ...x, quantity: Math.max(1, quantity) } : x))
  const remove = id => setItems(old => old.filter(x => x.id !== id))
  const value = useMemo(() => ({ items, add, update, remove, count: items.reduce((n, x) => n + x.quantity, 0) }), [items])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export const useCart = () => useContext(CartContext)
