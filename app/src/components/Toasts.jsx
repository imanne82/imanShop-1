import { useStore } from '../context/StoreContext.jsx'
import Icon from './Icon.jsx'

export default function Toasts() {
  const { toasts } = useStore()
  if (toasts.length === 0) return null
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.tone}`}>
          <Icon name={t.tone === 'success' ? 'check' : 'close'} size={16} />
          {t.message}
        </div>
      ))}
    </div>
  )
}
