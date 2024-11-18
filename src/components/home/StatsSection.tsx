import {Col, Container, Row} from 'react-bootstrap'
import {robotoCondensed, monumentExtendedRegular} from '@/utils/Fonts'

// import gsap from "gsap";
// import { useEffect } from "react";

const StatsSection = () => {
  // useEffect(() => {
  //   gsap.fromTo(
  //     ".all-ctr",
  //     {
  //       y: "-600",
  //       opacity: 0,
  //       transformOrigin: "top",
  //       height: "0%",
  //     },
  //     {
  //       y: "0",
  //       height: "64%",
  //       opacity: 1,
  //       transition: "all 1s",
  //       ease: "expo",
  //     }
  //   );

  //   gsap.fromTo(
  //     ".speakers-test",
  //     {
  //       y: "-600",
  //       opacity: 0,
  //       transformOrigin: "top",
  //       height: "0%",
  //     },
  //     {
  //       y: "0",
  //       height: "64%",
  //       opacity: 1,
  //       transition: "all 1s",
  //       ease: "expo",
  //     }
  //   );

  //   gsap.fromTo(
  //     ".ctr-creators",
  //     {
  //       y: "200",
  //       opacity: 0,
  //       transformOrigin: "top",
  //       height: "0%",
  //     },
  //     {
  //       y: "0",
  //       height: "100%",
  //       opacity: 1,
  //       transition: "all 1s",
  //       ease: "expo",
  //     }
  //   );

  //   gsap.fromTo(
  //     ".ctr-attendees",
  //     {
  //       y: "-600",
  //       opacity: 0,
  //       transformOrigin: "top",
  //       height: "0%",
  //     },
  //     {
  //       y: "0",
  //       height: "64%",
  //       opacity: 1,
  //       transition: "all 1s",
  //       ease: "expo",
  //     }
  //   );

  //   gsap.fromTo(
  //     ".stats-container",
  //     {
  //       y: "200",
  //       opacity: 0,
  //       transformOrigin: "top",
  //       height: "0%",
  //     },
  //     {
  //       y: "0",
  //       height: "100%",
  //       opacity: 1,
  //       transition: "all 1s",
  //       ease: "expo",
  //     }
  //   );

  //   gsap.to(".ctr-attendees", {
  //     innerText: 7800,
  //     duration: 3,
  //     snap: {
  //       innerText: 10,
  //     },
  //   });
  //   gsap.to(".ctr-creators", {
  //     innerText: 3000,
  //     duration: 3,
  //     snap: {
  //       innerText: 10,
  //     },
  //   });
  //   gsap.to(".speakers-test", {
  //     innerText: 195,
  //     duration: 3,
  //     snap: {
  //       innerText: 1,
  //     },
  //   });
  // }, []);

  return (
    <Container
      fluid
      className='stats-container px-0 d-flex flex-grow-1 justify-content-center py-5'
    >
      <Row className='justify-content-center flex-grow-1 align-items-center'>
        <Col>
          <Container>
            <Row className='justify-content-center'>
              <Col xs={4} sm={4} md={4} lg={4} className=''>
                <h1
                  className={`all-ctr text-center text-white title-text ls-3 ${monumentExtendedRegular.className}`}
                >
                  <span className='ctr-creators title-text ls-3'>15000</span>
                  <sup
                    style={{
                      verticalAlign: 'super',
                      top: 1,
                    }}
                    className='plus-text'
                  >
                    +
                  </sup>
                </h1>
                <p
                  className={`all-ctr text-center text-white section-txt section-p mb-0 ${robotoCondensed.className}`}
                >
                  ATTENDEES
                </p>
              </Col>
              <Col xs={4} md={4} sm={4} lg={3}>
                <h1
                  className={`all-ctr text-center text-white  title-text ls-3 ${monumentExtendedRegular.className}`}
                >
                  <span className='ctr-creators title-text ls-3'>5000</span>
                  <sup
                    style={{
                      verticalAlign: 'super',
                      top: 1,
                    }}
                    className='plus-text'
                  >
                    +
                  </sup>
                </h1>
                <p
                  className={`all-ctr text-center text-white section-txt section-p mb-0  ${robotoCondensed.className}`}
                >
                  CONTENT CREATORS
                </p>
              </Col>
              <Col xs={4} md={4} sm={4} lg={3}>
                {/* <h1
                  className={`speakers-test text-white text-center title-text ls-3 ${monumentExtendedRegular.className}`}
                >
                  195
                </h1> */}
                <h1
                  className={`all-ctr text-center text-white  title-text ls-3 ${monumentExtendedRegular.className}`}
                >
                  <span className='ctr-creators title-text ls-3'>250</span>
                  <sup
                    style={{
                      verticalAlign: 'super',
                      top: 1,
                    }}
                    className='plus-text'
                  >
                    +
                  </sup>
                </h1>
                <p
                  className={`all-ctr text-center text-white section-p mb-0 ${robotoCondensed.className}`}
                >
                  SPEAKERS
                </p>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default StatsSection
