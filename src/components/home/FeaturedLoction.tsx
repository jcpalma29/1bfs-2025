import {Location} from '@/data/types/Location'
// import useIsomorphicLayoutEffect from "@/hooks/useIsomorphicLayoutEffect";
import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import clsx from 'clsx'
import {useCallback, useMemo, useState} from 'react'
import {Accordion, Col, Collapse, Container, Row} from 'react-bootstrap'
// import { gsap } from "gsap";
interface SectionProps {
  locations?: Location[]
}

const FeaturedLocation = ({locations}: SectionProps) => {
  const [eventKey, setEventKey] = useState<string>('technology')
  // const [exploreContainerRef, setExploreContainerRef] =
  //   useState<HTMLElement | null>(null);
  const mobileAccordionContent = useMemo((): JSX.Element[] | null => {
    return locations
      ? locations?.map((_location: Location, i) => (
          <Accordion.Item key={i} eventKey={i.toString()}>
            <Accordion.Header
              className={`${robotoCondensed.className} bg-${_location.slug?.toLowerCase()}`}
            >
              {_location.name}
            </Accordion.Header>
            <Accordion.Body className={`text-white fs-4 ${robotoCondensed.className}`}>
              {_location.description}
            </Accordion.Body>
          </Accordion.Item>
        ))
      : null
  }, [locations])

  const renderMobileAccordion = useMemo(() => {
    return locations ? (
      <Accordion className='c-accordion pb-4 award-acc' defaultActiveKey={'0'}>
        {mobileAccordionContent}
      </Accordion>
    ) : null
  }, [locations, mobileAccordionContent])

  const accordionHeadings = useCallback(
    (key: string) => {
      return locations?.map((_location, i) => {
        return (
          <Col
            key={i}
            sm={4}
            className={clsx(
              'cursor-pointer',
              `c-accordion-item bg-${_location.slug?.toLowerCase()}`,
              `${key === _location.slug?.toLowerCase() && 'active'}`
            )}
          >
            <div
              className='c-accordion-body d-flex flex-column justify-content-between px-3 py-4'
              aria-controls={`expand-key-${_location.slug?.toLowerCase()}`}
              aria-expanded={key === _location.slug?.toLowerCase()}
              onClick={() => _location.slug && setEventKey(_location?.slug.toLowerCase())}
              aria-roledescription={`${_location.slug}-expander`}
              aria-label={`${_location.slug}-expander`}
              role='tab'
            >
              <h1
                className={`text-white text-uppercase c-accordion-title cursor-pointer ${robotoCondensed.className}`}
                aria-label={_location.name}
              >
                {_location.name}
              </h1>
              <div className={'c-accordion-caret'} />
            </div>
          </Col>
        )
      })
    },
    [locations]
  )

  const collapsedDescription = useCallback(
    (key: string) => {
      return locations?.map((_location, i) => {
        return (
          <Collapse key={i} in={key === _location?.slug?.toLowerCase()}>
            <div
              id={`expand-key-${_location?.slug?.toLowerCase()}`}
              className={`my-5 mx-2 fs-regular fs-3 text-white ${robotoCondensed.className}`}
            >
              <p>{_location.description}</p>
            </div>
          </Collapse>
        )
      })
    },
    [locations]
  )

  // useIsomorphicLayoutEffect(() => {
  //   const timeline = gsap
  //     .timeline({
  //       defaults: {
  //         duration: 1,
  //       },
  //       scrollTrigger: {
  //         trigger: exploreContainerRef,
  //         start: "top-=20px bottom-=200px",
  //         end: "top+=20px bottom-=200px",
  //         scrub: true,
  //       },
  //     })
  //     .fromTo(
  //       ".feat-trigger",
  //       {
  //         x: "-2000",
  //         opacity: 0,
  //         transformOrigin: "left",
  //         transition: "all 0.5s",
  //         duration: 2,
  //         width: "0%",
  //       },
  //       {
  //         x: "0",
  //         width: "100%",
  //         opacity: 1,
  //         transition: "all 0.5s",
  //         duration: 2,
  //       }
  //     )
  //     .fromTo(
  //       ".right-to-left",
  //       {
  //         x: "2000",
  //         opacity: 0,
  //         transformOrigin: "right",
  //         transition: "all 1s",
  //         duration: 2,
  //       },
  //       {
  //         x: "0",
  //         width: "100%",
  //         opacity: 1,
  //         transition: "all 1s",
  //         duration: 2,
  //       }
  //     );

  //   return () => {
  //     timeline.kill();
  //   };
  // }, [exploreContainerRef]);

  return (
    <Container
      fluid
      className='feat-trigger px-0 bg-track-color'
      // ref={setExploreContainerRef}
    >
      <Row className='right-to-left'>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row>
              <Col className='position-relative'>
                <h1 className={`text-white ${monumentExtendedRegular.className} my-4`}>
                  EXPLORE OUR SUMMIT TRACKS
                </h1>
              </Col>
            </Row>
            <Row className='mb-5'>
              <Col>
                <h3 className={`text-white ${robotoCondensed.className}`}>
                  {`Explore the three distinct tracks, with the option to access one or all based on your preference.`}
                </h3>
              </Col>
            </Row>
            <Row className='d-block d-sm-none'>
              <Col>{renderMobileAccordion}</Col>
            </Row>
            <Row className='d-none d-sm-block mt-5'>
              <Col>
                <Container fluid='xl'>
                  <Row className='c-accordion' role='tablist'>
                    {accordionHeadings(eventKey)}
                  </Row>
                  <Row>
                    <Col className='c--body'>{collapsedDescription(eventKey)}</Col>
                  </Row>
                </Container>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default FeaturedLocation
