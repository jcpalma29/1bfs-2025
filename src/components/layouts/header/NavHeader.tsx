/* eslint-disable react-hooks/exhaustive-deps */
import React, {useCallback, useEffect, useMemo, useState} from 'react'
import {Container, Nav, Navbar, Offcanvas, Row, Stack, Col} from 'react-bootstrap'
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

interface NavHeaderProps {
  showMenu?: boolean
}

export const NavHeader = ({showMenu = true}: NavHeaderProps) => {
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
        {/* <Nav.Link href='/tickets' aria-label='PDF Download'>
          <Button className='nav-booking' size='sm'>
            <span className={`${robotoCondensed.className}`}>DOWNLOAD MAP</span>
          </Button>
        </Nav.Link> */}

        <Nav.Link
          href='/speakers'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/speakers'}
          aria-label='Speaker'
        >
          Speakers
        </Nav.Link>
        <Nav.Link
          href='/agenda'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/agenda'}
          aria-label='Agenda'
        >
          1B AGENDA
        </Nav.Link>

        <Nav.Link
          href='/workshops'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/workshops'}
          aria-label='Workshops'
        >
          Workshops
        </Nav.Link>
        {/* <Nav.Link
          href='/1b-spaces'
          className={clsx(
            currentPathName.startsWith('/1b-spaces?')
              ? robotoCondensedBold.className
              : robotoCondensed.className
          )}
          active={currentPathName === '/1b-spaces'}
          aria-label='Spaces'
        >
          1B SPACES
        </Nav.Link> */}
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
          // href='https://vote.1billionsummit.com'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/1b-awards'}
          aria-label='Summit 1 Billion Awards'
        >
          1B Award
        </Nav.Link> */}
        {/* <Nav.Link
          href='/map'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/map'}
          aria-label='Map'
        >
          1B MAP
        </Nav.Link> */}
        {/* <Nav.Link
          href='/faq'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/faq'}
          aria-label='Summit Frequently Asked Questions'
        >
          FAQ
        </Nav.Link> */}
        {/* <Nav.Link
          href='/news'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/news'}
          aria-label='Summit News'
        >
          NEWS
        </Nav.Link> */}
        {/* {!user && (
          <Nav.Link
            href='/portal/login'
            className={`${robotoCondensed.className}`}
            active={currentPathName === '/portal/login'}
            aria-label='Summit Account Login'
          >
            Login
          </Nav.Link>
        )} */}
        {/* {currentPathName !== '/tickets' && (
          <Nav.Link href='/tickets' aria-label='Summit Sale Tickets - Book Now'>
            <Button className='nav-booking' size='lg'>
              <span className={`${robotoCondensed.className}`}>BOOK YOUR TICKET</span>
            </Button>
          </Nav.Link>
        )} */}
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
        <Nav.Link
          href='/agenda'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/agenda'}
          aria-label='Agenda'
        >
          1B AGENDA
        </Nav.Link>

        <Nav.Link
          href='/workshops'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/workshops'}
          aria-label='Workshops'
        >
          Workshops
        </Nav.Link>
        {/* <Nav.Link
          href='/1b-spaces'
          className={clsx(
            currentPathName.startsWith('/1b-spaces')
              ? robotoCondensedBold.className
              : robotoCondensed.className
          )}
          active={currentPathName === '/1b-spaces'}
          aria-label='Spaces'
        >
          1B SPACES
        </Nav.Link> */}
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
          // href='https://vote.1billionsummit.com'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/1b-awards'}
          aria-label='Summit 1 Billion Awards'
        >
          1B Award
        </Nav.Link> */}
        {/* <Nav.Link
          href='/map'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/map'}
          aria-label='1B Full Map'
        >
          1B MAP
        </Nav.Link> */}
        {/* <Nav.Link
          href='/news'
          className={`${robotoCondensed.className}`}
          active={currentPathName === '/news'}
          aria-label='Summit News'
        >
          NEWS
        </Nav.Link> */}
        {/* {!user && (
          <Nav.Link
            href='/portal/login'
            className={`${robotoCondensed.className}`}
            active={currentPathName === '/portal/login'}
            aria-label='Summit Account Login'
          >
            Login
          </Nav.Link>
        )} */}
        {/* {currentPathName !== '/tickets' && (
          <Nav.Link href='/tickets' aria-label='Summit Sale Tickets - Book Now'>
            <Button className='nav-booking' size='lg'>
              <span className={`${robotoCondensed.className}`}>BOOK YOUR TICKET</span>
            </Button>
          </Nav.Link>
        )} */}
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

  const joinMenu = useMemo(() => {
    return (
      <Nav className='align-items-center'>
        <div className='avatar-img-container'>{renderAvatar}</div>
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
            {/* <Image
              alt={user?.name || '1BFS'}
              src='/static/icons/logo-blue.svg'
              width={100}
              height={100}
              loading='lazy'
              className='img-fluid'
            /> */}
            <Image
              alt={user?.name || '1BFS'}
              src='/static/icons/solaax-colored.svg'
              width={200}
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
          <Navbar.Brand className='me-0'>
            <Nav.Link href='/' className='logo-nv me-0' aria-label='1 Billion Followers Summit'>
              <KTSVG path='/static/icons/new-logo.svg' />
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
                {/* <KTSVG path='/static/icons/logo-blue.svg' /> */}
                {/* <KTSVG path='/static/icons/solaax-colored.svg' /> */}
                <Image
                  alt={user?.name || '1BFS'}
                  src='/static/icons/solaax-colored.svg'
                  width={200}
                  height={150}
                  loading='lazy'
                  className='img-fluid'
                />
              </Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body className='align-self-end'>
              {showMenu ? (isLargeScreen ? menuItems : canvasMenuItems) : joinMenu}
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
      </Navbar>
    </>
  )
}
