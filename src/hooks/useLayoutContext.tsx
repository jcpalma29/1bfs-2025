import React, {useState, createContext, useMemo, useContext, ReactNode} from 'react'

const LayoutContext = createContext<LayoutContextData | null>(null)

export interface LayoutContextData {
  toolbar: HTMLElement | null
  headerContent: HTMLElement | null
  headerControls: HTMLElement | null
  setToolbar: (el: HTMLElement | null) => void
  setHeaderContent: (el: HTMLElement | null) => void
  setHeaderControls: (el: HTMLElement | null) => void
}

export interface LayoutProviderProps {
  children?: ReactNode
}

export const LayoutProvider = ({children}: LayoutProviderProps) => {
  const [toolbar, setToolbar] = useState<HTMLElement | null>(null)
  const [headerContent, setHeaderContent] = useState<HTMLElement | null>(null)
  const [headerControls, setHeaderControls] = useState<HTMLElement | null>(null)

  const value = useMemo(
    (): LayoutContextData => ({
      toolbar,
      headerContent,
      headerControls,
      setToolbar,
      setHeaderContent,
      setHeaderControls,
    }),
    [headerContent, headerControls, toolbar]
  )

  return <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>
}

export const useLayoutContext = () => {
  const data = useContext(LayoutContext)

  if (!data) {
    throw new Error('No waiver provider.')
  }

  return data
}
