import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Offcanvas, Button } from 'react-bootstrap'
import { robotoCondensedBold } from '@/utils/Fonts'
import { TreeSelect } from '../inputs/TreeSelect/TreeSelect'
import { ApiTree } from '../utils/Tree/ApiTree'
import { TopicLocationModel } from '@/data/types/Location'
import { TopicTypeModel } from '@/data/types/Topic'

interface AdvanceFilterOffCanvasProps {
  show: boolean
  onHide: () => void
  onReset: () => void
  onSubmit: (filters: { location?: string[]; topicType?: string[] }) => void;
  title?: string
  locations: TopicLocationModel[]
  topicTypes: TopicTypeModel[]
}

const AdvanceFilterOffCanvas = ({
  show,
  onHide,
  onReset,
  onSubmit,
  locations,
  topicTypes,
  title = 'FILTERS',
}: AdvanceFilterOffCanvasProps) => {
  const [tempLocation, setTempLocation] = useState<string[]>([])
  const [tempTopicType, setTempTopicType] = useState<string[]>([])
  const [selectedLocation, setSelectedLocation] = useState<string[]>([])
  const [selectedTopicType, setSelectedTopicType] = useState<string[]>([])

  useEffect(() => {
    if (show) {
      setTempLocation(selectedLocation)
      setTempTopicType(selectedTopicType)
    }
  }, [show, selectedLocation, selectedTopicType])

  const handleReset = useCallback(() => {
    setSelectedLocation([])
    setSelectedTopicType([])
    setTempLocation([])
    setTempTopicType([])
    onReset()
    onHide()
  }, [onHide, onReset])

  const handleApply = useCallback(() => {
    setSelectedLocation(tempLocation)
    setSelectedTopicType(tempTopicType)
    onSubmit({ location: tempLocation, topicType: tempTopicType })
    onHide()
  }, [onHide, onSubmit, tempLocation, tempTopicType])

  const handleClose = useCallback(() => {
    setTempLocation(selectedLocation)
    setTempTopicType(selectedTopicType)
    onHide()
  }, [selectedLocation, selectedTopicType, onHide])

  const locationItems = useMemo(() => new ApiTree(locations).getTreeSelectItems(), [locations])
  const topicTypeItems = useMemo(() => new ApiTree(topicTypes).getTreeSelectItems(), [topicTypes])

  return (
    <Offcanvas placement='end' show={show} onHide={handleClose}>
      <Offcanvas.Header closeButton className='px-3 py-3 border-0'>
        <Offcanvas.Title>
          <h3 className={`${robotoCondensedBold.className} mb-0`}>{title}</h3>
        </Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body
        className='d-flex flex-column justify-content-between'
        style={{ height: '100vh' }}
      >
        <div className='flex-grow-1 overflow-auto'>
          <>
            <TreeSelect
              label='Location'
              hasNone
              items={locationItems}
              onChange={(loc: string[]) => setTempLocation(loc)}
              values={tempLocation}
              className='w-100 px-3'
              radioName='parentCode'
              labelClassName={`${robotoCondensedBold.className} text-uppercase`}
            />
            <TreeSelect
              label='Topic Types'
              items={topicTypeItems}
              onChange={(types: string[]) => setTempTopicType(types)}
              values={tempTopicType}
              className='w-100 px-3'
              labelClassName={`${robotoCondensedBold.className} text-uppercase`}
            />
          </>
        </div>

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
