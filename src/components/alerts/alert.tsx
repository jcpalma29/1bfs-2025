import {useCallback, useMemo, useState} from 'react'
import {useOnMount} from '../../hooks/useOnMount'
import Markdown from 'markdown-to-jsx'
import {MetronicIconButton} from '../icon/MetronicIconButton'
import React from 'react'
import {robotoCondensed} from '@/utils/Fonts'

export interface AlertCreateOptions {
  message: string
  variant?: AlertVariant
  timeout?: number
}

export interface AlertData extends AlertCreateOptions {
  key: string
}

export type AlertVariant =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'warning'
  | 'success'
  | 'info'
  | 'light'
  | 'dark'
  | 'blue'

export interface AlertProps {
  children: string
  alertKey: string
  variant?: AlertVariant
  timeout?: number
  onClose?: (key: string) => void
}

export const Alert = ({children, variant = 'dark', timeout, alertKey, onClose}: AlertProps) => {
  const [timer, setTimer] = useState<NodeJS.Timeout | null>(null)

  const handleClose = useCallback(() => {
    onClose && onClose(alertKey)
    if (timer) {
      clearTimeout(timer)
    }
  }, [onClose, alertKey, timer])

  useOnMount(() => {
    if (timeout) {
      const timer = setTimeout(() => {
        handleClose()
      }, timeout)
      setTimer(timer)
    }
  })
  const bgColor = useMemo(() => {
    switch (variant) {
      case 'danger':
        return '#e15e5e'
      case 'success':
        return '#73c26e'
      default:
        return '#fefffe'
    }
  }, [variant])

  const txtColor = useMemo(() => {
    switch (variant) {
      case 'danger':
        return '#ffff'
      case 'success':
        return '#ffff'
      default:
        return '#0000'
    }
  }, [variant])
  return (
    <div
      style={{background: bgColor, color: txtColor}}
      className={`d-flex flex-column alert alert-${variant} px-3 pt-1 ${robotoCondensed.className}`}
      role='alert'
    >
      <MetronicIconButton
        variant='text'
        path={'/static/images/icons/Close.svg'}
        size='sm'
        classes={{
          icon: 'svg-icon-gray-700',
        }}
        onClick={handleClose}
        tooltip='Close'
        className='text-end p-0'
      />
      <Markdown>{String(children || '')}</Markdown>
    </div>
  )
}
