/* eslint-disable react/display-name */
import clsx from 'clsx'
import {forwardRef} from 'react'
import {Button, ButtonVariant, ButtonProps} from '../button/Button'
import {ColorVariant, MetronicIcon} from './MetronicIcon'
import { LoadingSpinner } from '../LoadingSpinner'
import React from 'react'

export type ButtonSize = 'sm' | 'md' | 'lg'

export interface MetronicIconButtonProps extends Omit<ButtonProps, 'children'> {
  path: string
  className?: string
  variant?: ButtonVariant
  tooltip?: string
  size?: ButtonSize
  loading?: boolean
  classes?: {
    icon?: string
  }
  style?: React.CSSProperties
  color?: ColorVariant
}

export const MetronicIconButton = forwardRef<HTMLButtonElement, MetronicIconButtonProps>(
  (
    {
      path,
      classes,
      title,
      className,
      size,
      style,
      loading = false,
      disabled,
      color,
      ...buttonProps
    },
    ref
  ) => {
    return (
      <Button
        className={clsx('btn-icon', className)}
        ref={ref}
        size={size}
        disabled={loading || disabled}
        {...buttonProps}
        style={style}
      >
        <LoadingSpinner spinnerOnly loading={loading}>
          <MetronicIcon
            className={clsx('m-0', classes?.icon)}
            size={size}
            path={path}
            color={color}
          />
          <p className='mb-0'>{title}</p>
        </LoadingSpinner>
      </Button>
    )
  }
)
