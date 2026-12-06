import { useState, useEffect } from 'react'
import { fetchAll } from '../data/apiClient'

export default function usePortfolioData() {
  const [state, setState] = useState({ data: null, loading: true, error: null })

  useEffect(() => {
    fetchAll()
      .then(data => setState({ data, loading: false, error: null }))
      .catch(err => setState({ data: null, loading: false, error: err }))
  }, [])

  return state
}
