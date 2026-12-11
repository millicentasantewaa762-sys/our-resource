import heroImage from '../assets/hero.png'

export const notify = (message, kind = 'success') => window.dispatchEvent(new CustomEvent('ecotrace:toast', { detail: { message, kind } }))

export const useHeroFallback = (event) => {
  if (!event.currentTarget.dataset.fallbackApplied) {
    event.currentTarget.dataset.fallbackApplied = 'true'
    event.currentTarget.src = heroImage
  }
}

export const formatDate = (date, options = { day: 'numeric', month: 'short', year: 'numeric' }) => date ? new Intl.DateTimeFormat('en-GB', options).format(new Date(date)) : '—'

export const relativeDate = (date) => {
  const days = Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 86400000))
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  return formatDate(date)
}

export const statusClass = (status) => status?.toLowerCase().replaceAll(' ', '-')
