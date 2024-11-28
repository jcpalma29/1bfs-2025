/* eslint-disable react-hooks/exhaustive-deps */
import React, {useCallback, useEffect, useMemo, useState} from 'react'
import {
  Button,
  Container,
  Nav,
  Navbar,
  Offcanvas,
  Row,
  Stack,
  Col,
  Accordion,
} from 'react-bootstrap'
import {robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {usePathname, useRouter} from 'next/navigation'
import {RootState} from '@/setup/redux/RootReducer'
import {actions} from '@/redux/AuthRedux'
import {KTSVG} from '@/components/icon/KSTVG'
import Link from 'next/link'
import {User} from '@/data/types/User'
import clsx from 'clsx'
import {PUBLIC_FILE_URL} from '@/config/env'
import {useAppDispatch, useAppSelector} from '@/setup/redux/Store'
import Image from 'next/image'
import {AgendaModel} from '@/data/types/Agenda'

interface Props {
  agenda: AgendaModel[]
}

export const NavHeader = ({agenda}: Props) => {
  const currentPathName = usePathname()
  const router = useRouter()
  const dispatch = useAppDispatch()
  const auth = useAppSelector((state: RootState) => state.auth?.auth)
  const [user, setUser] = useState<User | undefined>(undefined)
  const [isLargeScreen, setIsLargeScreen] = useState<boolean>(true)

  const [loginCanvas, setLoginCanvas] = useState<boolean>(false)
  const handleShowCanvas = () => setLoginCanvas(true)
  const handleHideCanvas = () => setLoginCanvas(false)

  const [menuCanvas, setMenuCanvas] = useState<boolean>(false)
  const handleShowMenuCanvas = () => setMenuCanvas(true)
  const handleHideMenuCanvas = () => setMenuCanvas(false)

  useEffect(() => {
    const updateScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 992)
    }

    updateScreenSize()
    window.addEventListener('resize', updateScreenSize)
    return () => window.removeEventListener('resize', updateScreenSize)
  }, [])

  useEffect(() => {
    if (auth) {
      setUser(auth?.user)
    }
  }, [setUser, auth])

  const handleLogout = useCallback(() => {
    handleHideCanvas()
    dispatch(actions.logout())
    router.replace('/')
  }, [dispatch, router])

  const renderAvatar = useMemo(() => {
    if (user) {
      return (
        <Stack direction='horizontal' gap={3} className='px-3 mb-3'>
          {user?.photo ? (
            <Image
              alt={user?.name}
              src={`${PUBLIC_FILE_URL}/${user?.photo?.slug}?w=80&h=80&auto=format`}
              className='img-fluid avatar-img'
              width={80}
              height={80}
              loading='lazy'
            />
          ) : (
            <div
              className={`avatar-code align-content-center text-center rounded-circle ${robotoCondensedBold.className}`}
            >
              <span>{user?.avatarCode}</span>
            </div>
          )}
          <div>
            {user?.name && <h3 className={`${robotoCondensedBold.className} mb-1`}>{user.name}</h3>}
            {user?.email && <p className={`m-0 ${robotoCondensed.className}`}>{user.email}</p>}
            {user?.mobile && <p className={`m-0 ${robotoCondensed.className}`}>{user.mobile}</p>}
          </div>
        </Stack>
      )
    }
    return null
  }, [user])

  const menuItems = useMemo(() => {
    return (
      <Nav className='align-items-center'>
        <div className='avatar-img-container'>{renderAvatar}</div>
        {user && (
          <Nav.Link
            href={'/portal/tickets'}
            className={`${robotoCondensed.className} offcanvas-user-link`}
            active={currentPathName === '/portal/tickets'}
            aria-label='My Tickets'
          >
            MY TICKETS
          </Nav.Link>
        )}
        <Nav.Link
          href='/speakers'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/speakers'}
          aria-label='Speaker'
        >
          Speakers
        </Nav.Link>

        <Nav.Item className='nav-item dropdown'>
          <span
            style={{cursor: 'pointer'}}
            className={clsx(
              robotoCondensed.className,
              'nav-link',
              currentPathName.startsWith('/agenda/') &&
                agenda.some((item) => currentPathName.includes(`/agenda/${item.url.toLowerCase()}`))
                ? robotoCondensedBold.className
                : ''
            )}
            aria-label='Agenda'
          >
            1B AGENDA
          </span>
          <ul className='dropdown-menu'>
            {agenda.map((item) => (
              <li key={item.code}>
                <Link
                  href={`/agenda/${item.url.toLowerCase()}`}
                  className={clsx(
                    'dropdown-item',
                    robotoCondensed.className,
                    currentPathName.includes(`/agenda/${item.url.toLowerCase()}`) &&
                      robotoCondensedBold.className
                  )}
                  aria-label={item.name}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </Nav.Item>

        <Nav.Link
          href='/workshops'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/workshops'}
          aria-label='Workshops'
        >
          Workshops
        </Nav.Link>
        <Nav.Link
          href='/agenda'
          className={clsx(
            currentPathName.startsWith('/agenda?') 
            // || !agenda.some((item) => currentPathName.includes(`/agenda/${item.url.toLowerCase()}`))
              ? robotoCondensedBold.className
              : robotoCondensed.className
          )}
          active={currentPathName === '/agenda'}
          aria-label='Platform'
        >
          1B PLATFORM
        </Nav.Link>
        {/* <Nav.Link
          href='/sponsors'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/sponsors'}
          aria-label='Summit Sponsors'
        >
          Sponsors
        </Nav.Link>
        <Nav.Link
          href='/exhibitors'
          className={`${robotoCondensed.className}`}
          active={currentPathName == '/exhibitors'}
          aria-label='Summit Exhibitors'
        >
          Exhibitors
        </Nav.Link> */}
        {/* <Nav.Link
          href='/off-summit-events'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/off-summit-events'}
          aria-label='Off Summit Events'
        >
          Off-Summit Events
        </Nav.Link> */}
        {/* <Nav.Link
          href='/1b-pitches'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/1b-pitches'}
          aria-label='Summit 1 Billion Pitches'
        >
          1B Pitches
        </Nav.Link> */}
        {/* <Nav.Link
          href='/1b-awards'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/1b-awards'}
          aria-label='Summit 1 Billion Awards'
        >
          1B Award
        </Nav.Link> */}
        <Nav.Link
          href='/faq'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/faq'}
          aria-label='Summit Frequently Asked Questions'
        >
          FAQ
        </Nav.Link>
        {/* <Nav.Link
          href='/news'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/news'}
          aria-label='Summit News'
        >
          NEWS
        </Nav.Link> */}
        {!user && (
          <Nav.Link
            href='/portal/login'
            className={`${robotoCondensed.className}`}
            active={currentPathName === '/portal/login'}
            aria-label='Summit Account Login'
          >
            Login
          </Nav.Link>
        )}
        {currentPathName !== '/tickets' && (
          <Nav.Link href='/tickets' aria-label='Summit Sale Tickets - Book Now'>
            <Button className='nav-booking' size='lg'>
              <span className={`${robotoCondensed.className}`}>BOOK YOUR TICKET</span>
            </Button>
          </Nav.Link>
        )}
        {user && (
          <>
            <Nav.Link
              href='#'
              className={`${robotoCondensed.className} offcanvas-login-user`}
              onClick={handleShowCanvas}
              aria-controls='offcanvas-login-user'
              aria-label='Summit Account Profile'
            >
              {user?.photo ? (
                <Image
                  alt={user?.name}
                  src={`${PUBLIC_FILE_URL}/${user?.photo?.slug}?w=40&h=40&auto=format`}
                  width={40}
                  height={40}
                  className='img-fluid avatar-img wh-40px'
                  loading='lazy'
                />
              ) : (
                <div
                  className={`avatar-code wh-40px align-content-center text-center rounded-circle ${robotoCondensedBold.className}`}
                >
                  <span>{user?.avatarCode}</span>
                </div>
              )}
            </Nav.Link>
            <Nav.Link
              href={'/'}
              onClick={handleLogout}
              className={`${robotoCondensed.className} mt-5 pt-5 offcanvas-user-link`}
              aria-label='Summit Account Logout'
            >
              LOGOUT
            </Nav.Link>
          </>
        )}
      </Nav>
    )
  }, [renderAvatar, user, currentPathName, handleLogout])

  const canvasMenuItems = useMemo(() => {
    return (
      <Nav className='align-items-center'>
        <div className='avatar-img-container'>{renderAvatar}</div>
        {user && (
          <Nav.Link
            href={'/portal/tickets'}
            className={`${robotoCondensed.className} offcanvas-user-link`}
            active={currentPathName === '/portal/tickets'}
            aria-label='My Tickets'
          >
            MY TICKETS
          </Nav.Link>
        )}
        <Nav.Link
          href='/speakers'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/speakers'}
          aria-label='Speaker'
        >
          Speakers
        </Nav.Link>
        <Accordion flush>
          <Accordion.Item eventKey='0'>
            <Accordion.Header
              className={clsx(
                robotoCondensed.className,
                'agenda-accordion-container',
                currentPathName.startsWith('/agenda/') &&
                  agenda.some((item) =>
                    currentPathName.includes(`/agenda/${item.url.toLowerCase()}`)
                  )
                  ? robotoCondensedBold.className
                  : '',
              )}
            >
              <h3 className={ currentPathName.startsWith('/agenda/') &&
                 agenda.some((item) =>
                  currentPathName.includes(`/agenda/${item.url.toLowerCase()}`)
                )
                ? 'agenda-link-act'
                : ''}>
                1B AGENDA
              </h3>
            </Accordion.Header>
            <Accordion.Body className='d-flex flex-column align-items-center mt-1 mb-4'>
              {agenda.map((item) => (
                <Link
                  key={item.code}
                  href={`/agenda/${item.url.toLowerCase()}`}
                  className={clsx(
                    'agenda-link',
                    robotoCondensed.className,
                    currentPathName.includes(`/agenda/${item.url.toLowerCase()}`) &&
                      robotoCondensedBold.className,
                    currentPathName.includes(`/agenda/${item.url.toLowerCase()}`) &&
                      'agenda-link-act'
                  )}
                  aria-label={item.name}
                  onClick={handleHideMenuCanvas}
                >
                  <h4>{item.name}</h4>
                </Link>
              ))}
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>

        <Nav.Link
          href='/workshops'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/workshops'}
          aria-label='Workshops'
        >
          Workshops
        </Nav.Link>
        <Nav.Link
          href='/agenda'
          className={clsx(
            robotoCondensed.className,
            currentPathName.startsWith('/agenda/') 
            // || !agenda.some((item) => currentPathName.includes(`/agenda/${item.url.toLowerCase()}`))
              ? robotoCondensedBold.className
              : ''
          )}
          active={currentPathName === '/agenda'}
          aria-label='Platform'
        >
          1B PLATFORM
        </Nav.Link>
        {/* <Nav.Link
          href='/sponsors'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/sponsors'}
          aria-label='Summit Sponsors'
        >
          Sponsors
        </Nav.Link>
        <Nav.Link
          href='/exhibitors'
          className={`${robotoCondensed.className}`}
          active={currentPathName == '/exhibitors'}
          aria-label='Summit Exhibitors'
        >
          Exhibitors
        </Nav.Link> */}
        {/* <Nav.Link
          href='/off-summit-events'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/off-summit-events'}
          aria-label='Off Summit Events'
        >
          Off-Summit Events
        </Nav.Link> */}
        {/* <Nav.Link
          href='/1b-pitches'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/1b-pitches'}
          aria-label='Summit 1 Billion Pitches'
        >
          1B Pitches
        </Nav.Link> */}
        {/* <Nav.Link
          href='/1b-awards'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/1b-awards'}
          aria-label='Summit 1 Billion Awards'
        >
          1B Award
        </Nav.Link> */}
        <Nav.Link
          href='/faq'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/faq'}
          aria-label='Summit Frequently Asked Questions'
        >
          FAQ
        </Nav.Link>
        {/* <Nav.Link
          href='/news'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/news'}
          aria-label='Summit News'
        >
          NEWS
        </Nav.Link> */}
        {!user && (
          <Nav.Link
            href='/portal/login'
            className={`${robotoCondensed.className}`}
            active={currentPathName === '/portal/login'}
            aria-label='Summit Account Login'
          >
            Login
          </Nav.Link>
        )}
        {currentPathName !== '/tickets' && (
          <Nav.Link href='/tickets' aria-label='Summit Sale Tickets - Book Now'>
            <Button className='nav-booking' size='lg'>
              <span className={`${robotoCondensed.className}`}>BOOK YOUR TICKET</span>
            </Button>
          </Nav.Link>
        )}
        {user && (
          <>
            <Nav.Link
              href='#'
              className={`${robotoCondensed.className} offcanvas-login-user`}
              onClick={handleShowCanvas}
              aria-controls='offcanvas-login-user'
              aria-label='Summit Account Profile'
            >
              {user?.photo ? (
                <Image
                  alt={user?.name}
                  src={`${PUBLIC_FILE_URL}/${user?.photo?.slug}?w=40&h=40&auto=format`}
                  width={40}
                  height={40}
                  className='img-fluid avatar-img wh-40px'
                  loading='lazy'
                />
              ) : (
                <div
                  className={`avatar-code wh-40px align-content-center text-center rounded-circle ${robotoCondensedBold.className}`}
                >
                  <span>{user?.avatarCode}</span>
                </div>
              )}
            </Nav.Link>
            <Nav.Link
              href={'/'}
              onClick={handleLogout}
              className={`${robotoCondensed.className} mt-5 pt-5 offcanvas-user-link`}
              aria-label='Summit Account Logout'
            >
              LOGOUT
            </Nav.Link>
          </>
        )}
      </Nav>
    )
  }, [renderAvatar, user, currentPathName, handleLogout])

  return (
    <>
      <Offcanvas placement='end' show={loginCanvas} onHide={handleHideCanvas}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>
            <Image
              alt={user?.name || '1BFS'}
              src='/static/icons/logo-blue.svg'
              width={100}
              height={100}
              loading='lazy'
              className='img-fluid'
            />
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className='align-self-end'>
          <Container className='h-100'>
            <Row className='d-flex flex-column justify-content-between h-100'>
              <Col>
                <Stack direction='vertical' gap={3} className='align-items-center'>
                  <div className='mb-3'>{renderAvatar}</div>
                  <Link
                    href={'/portal/tickets'}
                    onClick={handleHideCanvas}
                    className={clsx(
                      'fs-3 text-decoration-none nav-link mb-2',
                      currentPathName === '/portal/tickets' && 'active'
                    )}
                    aria-label='My Tickets'
                  >
                    MY TICKETS
                  </Link>
                </Stack>
              </Col>
              <Col className='align-content-end text-center'>
                <Link
                  href={'/'}
                  onClick={handleLogout}
                  className={clsx('fs-3 text-decoration-none nav-link my-4')}
                  aria-label='Summit Account Logout'
                >
                  LOGOUT
                </Link>
              </Col>
            </Row>
          </Container>
        </Offcanvas.Body>
      </Offcanvas>
      <Navbar expand='lg' className='py-3 justify-content-between'>
        <Container fluid='xl'>
          <Navbar.Brand>
            <Nav.Link href='/' className='w-150px' aria-label='1 Billion Followers Summit'>
              <KTSVG path='/static/icons/logo.svg' />
            </Nav.Link>
          </Navbar.Brand>
          <Navbar.Toggle
            aria-controls='offcanvas-navbar-expand'
            className='border-0'
            onClick={handleShowMenuCanvas}
          />
          <Navbar.Offcanvas
            placement='end'
            aria-labelledby='offcanvas-navbar-expand'
            id='offcanvas-navbar-expand'
            className='w-100vw'
            show={menuCanvas}
            onHide={handleHideMenuCanvas}
          >
            <Offcanvas.Header closeButton>
              <Offcanvas.Title>
                <KTSVG path='/static/icons/logo-blue.svg' />
              </Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body className='align-self-end'>
              {isLargeScreen ? menuItems : canvasMenuItems}
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
      </Navbar>
    </>
  )
}
