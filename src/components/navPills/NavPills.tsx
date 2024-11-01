import React, {ChangeEvent, useCallback, useState} from 'react'
import {Col, Nav, Row, Tab} from 'react-bootstrap'
import {TextInput} from '../textInput/TextInput'
import {Button} from '../button/Button'
import {KTSVG} from '../icon/KSTVG'
import moment from 'moment'
import {useBreakpoint} from '@/hooks/useBreakPoints'
import {useFilterState} from '@/hooks/useFilterState'
import {useOnChange} from '@/hooks/useOnChange'
import {FilterModel} from '../models/FilterModel'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import AdvanceFilterOffCanvas from '../offcanvas/AdvanceFilterOffCanvas'

interface NavPillsProps<T> {
  items: T[]
  itemKeys: string[]
  renderTabContent: (item: T[], index: number) => React.ReactNode
  isLoading?: boolean
  onFilter: (filter: FilterModel) => void
  initialFilters?: FilterModel
  onSelectKey?: (key: string | null) => void
  label?: string
  customLabel: string
  advancedFilters?: React.ReactNode
  resetAdvFilter?: () => void
  handleSubmitFilter?: () => void
  setAdvancedFilterValue?: (key: string, value: any) => void
}

const NavPills = <T extends Record<string, any>>({
  items,
  itemKeys,
  renderTabContent,
  isLoading,
  onFilter,
  initialFilters,
  onSelectKey,
  label,
  customLabel,
  advancedFilters,
  resetAdvFilter,
  handleSubmitFilter,
  setAdvancedFilterValue,
}: NavPillsProps<T>) => {
  const filterState = useFilterState(onFilter, {initialFilters})
  const {setSearch, search} = filterState
  const {isMobile} = useBreakpoint()
  const [selectedKey, setSelectedKey] = useState<string | null>(itemKeys[0])
  const [showOffCanvas, setShowOffCanvas] = useState(false)

  const handleSelect = useCallback(
    (key: string | null) => {
      setSelectedKey(key)
      onSelectKey?.(key)
    },
    [onSelectKey]
  )

  useOnChange(selectedKey, () => {
    if (selectedKey) {
      setSearch('')
    }
  })

  return (
    <>
      {itemKeys.length > 0 && (
        <Tab.Container activeKey={selectedKey ? selectedKey : itemKeys[0]} onSelect={handleSelect}>
          <Row className='align-items-center justify-content-between'>
            <Col xs={12} md={4} className='order-1 order-md-2 mb-2 mb-md-0'>
              <div className='d-flex align-items-center'>
                <TextInput
                  noMargin
                  placeholder='Search'
                  isSearch
                  className={`nav-pills-search ${robotoCondensed.className} w-100`}
                  value={search}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
                />
                {advancedFilters && (
                  <Button
                    onClick={() => setShowOffCanvas(true)}
                    tooltip='Advanced filters'
                    className='nav-pill-adv'
                  >
                    <KTSVG path='/static/images/icons/other1.svg' />
                  </Button>
                )}
              </div>
            </Col>
            <Col xs={12} md='auto' className='order-2 order-md-1'>
              <Nav variant='pills' className='flex-column flex-md-row w-100'>
                {itemKeys.map((key, index) => (
                  <Nav.Item key={key} className={isMobile ? 'w-100' : ''}>
                    <Nav.Link eventKey={key} className={`nav-items py-3`}>
                      {customLabel ? (
                        <>
                          <h3 className={`${monumentExtendedRegular.className} mb-0`}>
                            {customLabel} {index + 1}
                          </h3>
                          <h6
                            className={`${robotoCondensedBold.className} py-0 mb-0 text-uppercase `}
                          >
                         {moment(key).format('dddd, DD MMM')}
                          </h6>
                        </>
                      ) : (
                        <>
                          {label} {index + 1}
                        </>
                      )}
                    </Nav.Link>
                  </Nav.Item>
                ))}
              </Nav>
            </Col>
          </Row>
          <Tab.Content>
            <Tab.Pane eventKey={selectedKey ? selectedKey : itemKeys[0]}>
              {isLoading && items.length === 0 ? (
                <div className='d-flex justify-content-center align-items-center py-3'>
                  <h1 className='circle-loader text-primary' />
                </div>
              ) : (
                <Row>
                  <Col>{renderTabContent(items, itemKeys.indexOf(selectedKey!))}</Col>
                </Row>
              )}
            </Tab.Pane>
          </Tab.Content>
        </Tab.Container>
      )}
      <AdvanceFilterOffCanvas
        show={showOffCanvas}
        onHide={() => setShowOffCanvas(false)}
        onReset={resetAdvFilter || (() => {})}
        onSubmit={handleSubmitFilter || (() => {})}
        setAdvancedFilterValue={setAdvancedFilterValue || (() => {})}
        filterInputs={advancedFilters}
      />
    </>
  )
}

export default NavPills
