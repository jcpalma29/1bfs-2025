import { useLayoutContext } from '@/hooks/useLayoutContext'
import clsx from 'clsx'
import {ReactNode} from 'react'
import {createPortal} from 'react-dom'



export interface ToolbarProps {
  children?: ReactNode
}

export const Toolbar = ({children}: ToolbarProps) => {
  const {toolbar} = useLayoutContext()

  if (!toolbar) {
    return null
  }

  return createPortal(
    <div className='toolbar flex-column align-items-start' id='kt_toolbar'>
      <div id='kt_toolbar_container' className={clsx('d-flex h-100')}>
        <div
          className='flex-grow-1 d-flex flex-column justify-content-center'
          style={{minWidth: 0}}
        >
          {children}
        </div>
      </div>
    </div>,
    toolbar
  )
}
