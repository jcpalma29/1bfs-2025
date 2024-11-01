import React, {ReactNode, useCallback} from 'react'
import {Offcanvas, Button, Container, Stack} from 'react-bootstrap'
import {robotoCondensedBold} from '@/utils/Fonts'

interface AdvanceFilterOffCanvasProps {
  show: boolean
  onHide: () => void
  onReset: () => void
  onSubmit: () => void
  setAdvancedFilterValue: (key: string, value: any) => void
  filterInputs: ReactNode
  title?: string
}

const AdvanceFilterOffCanvas = ({
  show,
  onHide,
  onReset,
  onSubmit,
  setAdvancedFilterValue,
  filterInputs,
  title = 'FILTERS',
}: AdvanceFilterOffCanvasProps) => {
  const handleReset = useCallback(() => {
    onReset()
    setAdvancedFilterValue('', null)
    onHide()
  }, [onHide, onReset, setAdvancedFilterValue])

  const handleApply = useCallback(() => {
    onSubmit()
    onHide()
  }, [onHide, onSubmit])

  return (
    <Offcanvas placement='end' show={show} onHide={onHide}>
      <Offcanvas.Header closeButton className='px-3 py-3 border-0'>
        <Offcanvas.Title>
          <h3 className={`${robotoCondensedBold.className} mb-0`}>{title}</h3>
        </Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body
        className='d-flex flex-column justify-content-between'
        style={{height: '100vh'}}
      >
        <div className='flex-grow-1 overflow-auto'>{filterInputs}</div>

        <div className='mt-4 mx-2 pb-3'>
          <Button className='agenda-apply-button w-100' size='sm' onClick={handleApply}>
            <span className='fw-bold'>APPLY</span>
          </Button>
          <Button className='agenda-reset-button w-100 mt-2' size='sm' onClick={handleReset}>
            <span className='fw-bold'>RESET</span>
          </Button>
        </div>
      </Offcanvas.Body>
    </Offcanvas>
  )
}

export default AdvanceFilterOffCanvas
