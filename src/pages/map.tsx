/* eslint-disable */
import {Layout} from '@/components/Layout'
import {Button, Col, Container, Row} from 'react-bootstrap'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import {useEffect, useRef, useState} from 'react'
import {TransformWrapper, TransformComponent} from 'react-zoom-pan-pinch'
// import Image from 'next/image'
import Link from 'next/link'
import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'

//1B AGENDA COMPONENT

interface PageProps {
  appData: DefaulLayoutDataProps | undefined
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()

    return {props: {appData}}
  } catch (er) {
    return {props: {appData: null}}
  }
}
const MapSection = ({appData}: PageProps) => {
  const imgEl = useRef<HTMLImageElement>(null)
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    if (imgEl.current) {
      setLoading(false)
    }
  }, [imgEl])
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - Agenda'
        description='SHARE YOUR VISION WITH THE WORLD...'
      />
      <div className='bg-linear'>
        <Layout appData={appData}>
          <Container fluid>
            <Row>
              <Col>
                <NavHeader />
              </Col>
            </Row>
            <Row>
              <Container fluid className='px-0 bg-white'>
                <Row>
                  <Col>
                    <Container className='p-4 p-sm-4 mt-5' fluid='xl'>
                      <Row>
                        <Col className='d-flex  mb-4'>
                          <h3
                            className={`${monumentExtendedRegular.className} me-3 align-content-center mb-0`}
                          >
                            MAP
                          </h3>
                          <Link
                            href='https://1bfs-resources.pages.dev/map/1BFS-Map-v1.pdf'
                            target='_blank'
                          >
                            <Button
                              className='text-white nav-booking'
                              size='sm'
                              //   style={{backgroundColor: '#29a28d', padding: '5px 20px'}}
                            >
                              <span className={`${robotoCondensed.className}`}>
                                DOWNLOAD MAP AS PDF
                              </span>
                            </Button>
                          </Link>
                        </Col>
                      </Row>
                      <Row className='mb-2'>
                        <Col className='px-2'>
                          <h4 className={` ${robotoCondensed.className}`}>
                            {`Explore key locations at Jumeirah Emirates Towers, the Museum of the Future, and DIFC. Use this map to navigate event zones, sessions, and amenities, ensuring you don’t miss a moment of this exciting experience!`}
                          </h4>
                        </Col>
                      </Row>
                    </Container>
                  </Col>
                </Row>
              </Container>
              <Container
                style={
                  {
                    //   minHeight: '350px',
                  }
                }
                className='px-0'
              >
                {loading && (
                  <div className='d-flex justify-content-center align-items-center py-3'>
                    <h1 className='circle-loader text-primary' />
                  </div>
                )}
                <TransformWrapper initialScale={1}>
                  {/* {({zoomIn, zoomOut, resetTransform, ...rest}) => ( */}
                  <TransformComponent>
                    {/* <Image
                      ref={imgEl}
                      style={{
                        width: '100%',
                        // height: '650px',
                      }}
                      src='https://cdn-1bfs.imgix.net/1BFS-Map-Overview-v1.png'
                      height={350}
                      width={500}
                      className='img-fluid '
                      alt={`MAP`}
                      loading='lazy'
                    /> */}

                    <img
                      ref={imgEl}
                      style={{
                        width: '100%',
                        // height: '650px',
                        cursor: 'pointer',
                      }}
                      src='https://cdn-1bfs.imgix.net/1BFS-Map-Overview-v1.png'
                      alt='test'
                      // className='d-none d-sm-block'
                    />
                  </TransformComponent>
                  {/* )} */}
                </TransformWrapper>
              </Container>
            </Row>
          </Container>
          <FloatingButton />
        </Layout>
      </div>
    </>
  )
}

export default MapSection
