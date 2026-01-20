import { useCallback, useState } from 'react'

/**
 * Custom hook for managing async data fetching
 */
export const useAsync = (asyncFunction, immediate = true) => {
  const [state, setState] = useState({
    status: 'idle',
    data: null,
    error: null,
  })

  const execute = useCallback(async () => {
    setState({ status: 'pending', data: null, error: null })
    try {
      const response = await asyncFunction()
      setState({ status: 'success', data: response, error: null })
    } catch (error) {
      setState({ status: 'error', data: null, error })
    }
  }, [asyncFunction])

  useState(() => {
    if (immediate) execute()
  }, [execute, immediate])

  return { ...state, execute }
}

/**
 * Custom hook for form handling
 */
export const useForm = (initialValues, onSubmit) => {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await onSubmit(values)
  }

  return { values, errors, handleChange, handleSubmit }
}
