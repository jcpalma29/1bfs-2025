import {ReactNode, useMemo} from 'react'
import React from 'react'
import { useAlerts } from './useAlerts'
import { Alert } from './alert'

export const AlertContainer = () => {
  const {alerts, close} = useAlerts()

  const alertNodes = useMemo(() => {
    const nodes: ReactNode[] = []
    for (let i = alerts.length - 1; i >= 0; i--) {
      const alert = alerts[i]
      nodes.push(
        <Alert
          key={alert.key}
          alertKey={alert.key}
          timeout={alert.timeout}
          variant={alert.variant}
          onClose={close}
        >
          {alert.message}
        </Alert>
      )
    }
    return nodes
  }, [alerts, close])

  return <div className='alert-container position-fixed end-0 bottom-0 m-4'>{alertNodes}</div>
}
