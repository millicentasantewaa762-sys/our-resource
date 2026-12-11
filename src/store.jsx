import { useCallback, useEffect, useMemo, useState } from 'react'
import { seedData } from './data'
import { DataContext } from './ecotrace-context'

const STORAGE_KEY = 'ecotrace:data:v1'
const SESSION_KEY = 'ecotrace:agency-session'
const SCHEMA_VERSION = 1

const initialData = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return { version: SCHEMA_VERSION, ...seedData }
    const parsed = JSON.parse(saved)
    if (parsed.version !== SCHEMA_VERSION || !Array.isArray(parsed.reports)) {
      console.warn('EcoTrace Ghana data could not be read; restoring demonstration data.')
      return { version: SCHEMA_VERSION, ...seedData }
    }
    return { ...seedData, ...parsed, version: SCHEMA_VERSION }
  } catch (error) {
    console.error('EcoTrace Ghana could not load browser storage.', error)
    return { version: SCHEMA_VERSION, ...seedData }
  }
}

const makeId = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
const addActivity = (current, reportId, type, description, actor) => ({
  ...current,
  activities: [{ id: makeId('activity'), reportId, type, description, actor, createdAt: new Date().toISOString() }, ...current.activities],
})

export function DataProvider({ children }) {
  const [data, setData] = useState(initialData)
  const [admin, setAdmin] = useState(() => {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null') } catch (error) {
      console.error('EcoTrace Ghana could not load the agency session.', error)
      return null
    }
  })

  const commit = useCallback((updater) => {
    setData((current) => {
      const next = typeof updater === 'function' ? updater(current) : updater
      return next
    })
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (error) {
      console.error('EcoTrace Ghana could not save browser storage. Changes will be lost after this page is refreshed.', error)
    }
  }, [data])

  useEffect(() => {
    const sync = () => {
      try {
        const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
        if (parsed?.version === SCHEMA_VERSION) setData({ ...seedData, ...parsed })
      } catch (error) {
        console.error('EcoTrace Ghana could not synchronize browser storage.', error)
      }
    }
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('storage', sync)
    }
  }, [])

  const createReport = useCallback((record) => {
    const id = `ET-${String(Date.now()).slice(-7)}`
    const report = {
      ...record,
      id,
      status: 'Submitted',
      riskScore: null,
      createdAt: new Date().toISOString(),
      demonstration: false,
    }
    commit((current) => ({
      ...current,
      reports: [report, ...current.reports],
      caseHistory: {
        ...current.caseHistory,
        [id]: [{ id: makeId('history'), type: 'submitted', status: 'Submitted', actor: 'Community contributor', note: 'Report submitted for agency review.', createdAt: report.createdAt }],
      },
    }))
    return id
  }, [commit])

  const addComment = useCallback((reportId, name, text) => {
    const comment = { id: makeId('comment'), reportId, name, text, createdAt: new Date().toISOString() }
    commit((current) => ({ ...current, comments: [...current.comments, comment] }))
  }, [commit])

  const updateStatus = useCallback((reportId, status, note = '') => {
    const report = data.reports.find((item) => item.id === reportId)
    if (!report || report.status === status) return
    const createdAt = new Date().toISOString()
    commit((current) => {
      const next = {
        ...current,
        reports: current.reports.map((item) => item.id === reportId ? { ...item, status } : item),
        caseHistory: {
          ...current.caseHistory,
          [reportId]: [...(current.caseHistory[reportId] || []), {
            id: makeId('history'), type: 'status', previousStatus: report.status, status,
            actor: admin?.name || 'Agency reviewer', note, createdAt,
          }],
        },
      }
      return addActivity(next, reportId, 'status', `Status changed from ${report.status} to ${status}.${note ? ` ${note}` : ''}`, admin?.name || 'Agency reviewer')
    })
  }, [admin, commit, data.reports])

  const addCaseNote = useCallback((reportId, text, isPublic = false) => {
    const createdAt = new Date().toISOString()
    commit((current) => {
      const entry = { id: makeId(isPublic ? 'update' : 'note'), type: isPublic ? 'public-update' : 'internal-note', text, actor: admin?.name || 'Agency reviewer', createdAt }
      const next = {
        ...current,
        caseHistory: { ...current.caseHistory, [reportId]: [...(current.caseHistory[reportId] || []), entry] },
        ...(isPublic ? { updates: { ...current.updates, [reportId]: [...(current.updates?.[reportId] || []), entry] } } : {}),
      }
      return addActivity(next, reportId, isPublic ? 'public-update' : 'note', isPublic ? 'Official public update recorded.' : 'Private internal case note added.', admin?.name || 'Agency reviewer')
    })
  }, [admin, commit])

  const login = useCallback((email, password) => {
    if (email.trim().toLowerCase() !== 'admin@ecotrace.gh' || password !== 'EcoTrace@2026') return false
    const session = { email: 'admin@ecotrace.gh', name: 'Agency Administrator', signedInAt: new Date().toISOString() }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setAdmin(session)
    return true
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setAdmin(null)
  }, [])

  const resetData = useCallback(() => {
    commit({ version: SCHEMA_VERSION, ...seedData })
  }, [commit])

  const saveSettings = useCallback((settings) => {
    commit((current) => ({ ...current, settings: { ...current.settings, ...settings } }))
  }, [commit])

  const value = useMemo(() => ({
    data, admin, login, logout, createReport, addComment, updateStatus, addCaseNote, resetData, saveSettings,
  }), [data, admin, login, logout, createReport, addComment, updateStatus, addCaseNote, resetData, saveSettings])
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

