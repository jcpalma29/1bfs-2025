/* eslint-disable react-hooks/exhaustive-deps */
import React, {ChangeEvent, useCallback, useEffect, useState} from 'react'
import {Col, Nav, Row, Tab} from 'react-bootstrap'
import {TextInput} from '../textInput/TextInput'
import {Button} from '../button/Button'
import moment from 'moment'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import AdvanceFilterOffCanvas from '../offcanvas/AdvanceFilterOffCanvas'
import {UTC_OFFSET} from '@/config/env'
import {KTSVG} from '../icon/KSTVG'
import {TopicLocationModel} from '@/data/types/Location'
import {TopicTypeModel} from '@/data/types/Topic'
import {AgendaModel} from '@/data/types/Agenda'

interface NavPillsProps<T> {
  items: T[]
  itemKeys: string[]
  renderTabContent: (item: T[], index: number) => React.ReactNode
  isLoading?: boolean
  search: string
  onSearchChange: (value: string) => void
  resetAdvFilter?: () => void
  handleSubmitFilter?: (filters: {
    date?: string | null
    location?: string[] | null
    topicType?: string[] | null
    platform?: string[] | null
  }) => void
  locations: TopicLocationModel[]
  topicTypes: TopicTypeModel[]
  isPlatform: boolean
  platforms?: AgendaModel[]
  setIsloading?: (load: boolean) => void
}

const NavPills = <T extends Record<string, any>>({
  items,
  renderTabContent,
  isLoading,
  search,
  onSearchChange,
  resetAdvFilter,
  handleSubmitFilter,
  itemKeys,
  topicTypes,
  locations,
  isPlatform,
  platforms,
  setIsloading,
}: NavPillsProps<T>) => {
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const [showOffCanvas, setShowOffCanvas] = useState(false)
  const [typesFromParam, setTypesFromParam] = useState<string[] | null>(null)
  const [locFromParam, setLocFromParam] = useState<string[] | null>(null)
  const [platformFromParam, setPlatformFromParam] = useState<string[] | null>(null)
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null)
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null)

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const dateParam = urlParams.get('date')

    if (dateParam) {
      const eventDate = moment(dateParam).utcOffset(UTC_OFFSET).startOf('day').toISOString()
      if (itemKeys.includes(eventDate)) {
        setSelectedKey(eventDate)
      }
    }
  }, [itemKeys])

  const handleResetAdvFilter = useCallback(() => {
    setTypesFromParam(null)
    setLocFromParam(null)
    setPlatformFromParam(null)
    if (resetAdvFilter) resetAdvFilter()
  }, [])

  const handleSelect = (key: string | null) => {
    setIsloading?.(key != selectedKey)
    setSelectedKey(key)
    const formattedDate = key ? moment(key).format('YYYY-MM-DD') : null
    const urlParams = new URLSearchParams(window.location.search)
    const locParam = urlParams.get('location')
    const typeParam = urlParams.get('type')
    const platformParam = urlParams.get('platform')

    if (handleSubmitFilter) {
      handleSubmitFilter({
        date: formattedDate,
        location: locParam ? [locParam] : null,
        topicType: typeParam ? [typeParam] : null,
        platform: platformParam ? [platformParam] : null,
      })
    }
  }

  const handleAppliedFilters = useCallback(
    (filters: {location?: string[]; topicType?: string[]}) => {
      if (filters.topicType) setTypesFromParam(filters.topicType)
      const newSelectedLocation = selectedLocation ? [selectedLocation] : []

      if (handleSubmitFilter) {
        handleSubmitFilter({
          date: selectedKey
            ? moment(selectedKey).format('YYYY-MM-DD')
            : moment(itemKeys[0]).format('YYYY-MM-DD'),
          location: newSelectedLocation,
          topicType: filters.topicType || typesFromParam || [],
          platform: platformFromParam || [],
        })
      }
    },
    [selectedKey, selectedLocation, typesFromParam, handleSubmitFilter]
  )

  const handleLocationChange = useCallback(
    (code: string) => {
      const newSelectedLocation = selectedLocation === code ? null : code
      setSelectedLocation(newSelectedLocation)

      const newLocationArray = newSelectedLocation ? [newSelectedLocation] : []
      setLocFromParam(newLocationArray)
      if (handleSubmitFilter) {
        setIsloading?.(true)
        handleSubmitFilter({
          date: selectedKey
            ? moment(selectedKey).format('YYYY-MM-DD')
            : moment(itemKeys[0]).format('YYYY-MM-DD'),
          location: newLocationArray,
          platform: platformFromParam || [],
          topicType: typesFromParam || [],
        })
      }
    },
    [selectedLocation, selectedKey, typesFromParam, platformFromParam, handleSubmitFilter, itemKeys]
  )
  const handlePlatformChange = useCallback(
    (url: string) => {
      if (selectedPlatform === url) {
        return
      }

      setSelectedPlatform(url)
      setPlatformFromParam([url])

      if (handleSubmitFilter) {
        handleSubmitFilter({
          date: selectedKey
            ? moment(selectedKey).format('YYYY-MM-DD')
            : moment(itemKeys[0]).format('YYYY-MM-DD'),
          location: locFromParam || [],
          platform: [url],
          topicType: typesFromParam || [],
        })
      }
    },
    [selectedPlatform, selectedKey, typesFromParam, locFromParam, handleSubmitFilter, itemKeys]
  )

  useEffect(() => {
    if (platforms && platforms.length > 0) {
      setSelectedPlatform(platforms[0].url)
      setPlatformFromParam([platforms[0].url])
    }
  }, [])

  return (
    <>
      {itemKeys && itemKeys.length > 0 && (
        <Tab.Container
          {...(selectedKey && itemKeys.includes(selectedKey) ? {activeKey: selectedKey} : {})}
          onSelect={handleSelect}
        >
          <Row className='d-flex justify-content-start align-items-start flex-grow-1'>
            <Col xs={12} md={4} className='order-1 order-md-2 mb-2 mb-md-0 align-items-center mt-3'>
              <div className='d-flex justify-content-center'>
                <TextInput
                  noMargin
                  placeholder='Search'
                  isSearch
                  className={`${robotoCondensed.className} w-100`}
                  value={search}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value)}
                />
                <Button
                  onClick={() => setShowOffCanvas(true)}
                  tooltip='Advanced filters'
                  className='nav-pill-adv'
                  disabled={isLoading}
                >
                  <KTSVG path='/static/images/icons/other1.svg' />
                </Button>
              </div>
            </Col>

            <Col lg={8} md={8} sm={12} xs={12} className='order-2 order-md-1'>
              <Nav variant='pills' className='d-flex flex-row flex-nowrap'>
                {itemKeys.map((key, index) => (
                  <Nav.Item key={key}>
                    <Nav.Link
                      eventKey={key}
                      disabled={isLoading}
                      className='cnav-btn nav-itemp text-start'
                    >
                      <Col className='d-sm-block d-none d-lg-block d-md-block d-xl-block'>
                        <h3 className={`${monumentExtendedRegular.className} mb-0`}>
                          DAY 0{index + 1}
                        </h3>
                        <h6 className={`${robotoCondensedBold.className} mb-0 text-uppercase`}>
                          {moment(key).utcOffset(UTC_OFFSET).format('dddd, DD MMM')}
                        </h6>
                      </Col>
                      <Col className='d-lg-none d-md-none d-xl-none d-block d-sm-none'>
                        <h6
                          className={`${monumentExtendedRegular.className} mb-0 text-center px-0 fs-14px`}
                        >
                          DAY
                        </h6>
                        <h4
                          className={`${monumentExtendedRegular.className} mb-0 text-center px-0`}
                        >
                          0{index + 1}
                        </h4>
                        <h6
                          className={`${robotoCondensed.className} text-center mb-0 fs-10px text-uppercase`}
                        >
                          {moment(key).utcOffset(UTC_OFFSET).format('ddd, DD MMM')}
                        </h6>
                      </Col>
                    </Nav.Link>
                  </Nav.Item>
                ))}
              </Nav>
            </Col>
          </Row>
          {!isPlatform && (
            // <Row className='location-buttons-container mt-3 overflow-auto'>
            //   <Col sm={8}>
            //     {locations.map((location: any, i: any) => (
            //       <Button
            //         key={i}
            //         size='sm'
            //         onClick={() => handleLocationChange(location.code)}
            //         className={`location-btn ${selectedLocation === location.code ? 'active' : ''}`}
            //         disabled={isLoading}
            //       >
            //         <Col>{location.name}</Col>
            //       </Button>
            //     ))}
            //   </Col>
            // </Row>
            <div className='mt-3'>
              {Array.isArray(locations) &&
                locations.map((location: any, i: any) => (
                  <Button
                    key={i}
                    size='sm'
                    onClick={() => handleLocationChange(location.code)}
                    className={`location-btn mb-2 ${
                      selectedLocation === location.code ? 'active' : ''
                    }`}
                    disabled={isLoading}
                  >
                    {location.name}
                  </Button>
                ))}
            </div>
          )}
          {/* <Row className='location-buttons-container mt-3 overflow-auto'>
            <Col>
              {locations.map((location: any, i: any) => (
                <Button
                  key={i}
                  size='sm'
                  onClick={() => handleLocationChange(location.code)}
                  className={`location-btn ${selectedLocation === location.code ? 'active' : ''}`}
                >
                  <Col>{location.name}</Col>
                </Button>
              ))}
            </Col>
          </Row> */}

          {/* set here as initial value is the first object in platforms */}
          {isPlatform && platforms && platforms.length > 0 && (
            // <Row className='platform-buttons-container mt-3 overflow-auto'>
            //   <Col>
            //     {platforms.map((agenda: any, i: any) => (
            //       <Button
            //         key={i}
            //         size='sm'
            //         onClick={() => handlePlatformChange(agenda.url)}
            //         className={`platform-btn ${selectedPlatform === agenda.url ? 'active' : ''}`}
            //       >
            //         <Col>{agenda.name}</Col>
            //       </Button>
            //     ))}
            //   </Col>
            // </Row>
            <div className='mt-3'>
              {Array.isArray(platforms) &&
                platforms.map((agenda: any, i: any) => (
                  <Button
                    key={i}
                    size='sm'
                    onClick={() => handlePlatformChange(agenda.url)}
                    className={`platform-btn  mb-2 ${
                      selectedPlatform === agenda.url ? 'active' : ''
                    }`}
                  >
                    <Col>{agenda.name}</Col>
                  </Button>
                ))}
            </div>
          )}

          <Tab.Content>
            <Tab.Pane
              eventKey={selectedKey && itemKeys.includes(selectedKey) ? selectedKey : undefined}
            >
              {isLoading ? (
                <div className='d-flex justify-content-center align-items-center py-3'>
                  <h1 className='circle-loader text-primary' />
                </div>
              ) : Array.isArray(items) &&
                (items.length === 0 || !selectedKey || !itemKeys.includes(selectedKey)) ? (
                <Row
                  className={`mb-2 mx-0 ${robotoCondensed.className} topic-item d-flex justify-content-center`}
                >
                  No records found
                </Row>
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
        onReset={handleResetAdvFilter || (() => {})}
        onSubmit={handleAppliedFilters}
        topicTypes={topicTypes}
      />
    </>
  )
}

export default NavPills
