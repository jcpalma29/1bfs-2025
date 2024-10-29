import {Col, Container, Row} from 'react-bootstrap'
import {PageModel} from '@/data/types/Pages'
import {DraftJsRenderer} from '@/utils/DraftJsRenderer'
import {PUBLIC_FILE_URL} from '@/config/env'
// import { gsap } from "gsap";
// import { useState } from "react";
// import useIsomorphicLayoutEffect from "@/hooks/useIsomorphicLayoutEffect";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

interface SectionProps {
  content?: PageModel
}

const AboutUs = ({content}: SectionProps) => {
  // gsap.registerPlugin(ScrollTrigger);
  // const [aboutUsContainerRef, setAboutUsContainerRef] =
  //   useState<HTMLElement | null>(null);

  // useIsomorphicLayoutEffect(() => {
  //   const timeline = gsap
  //     .timeline({
  //       scrollTrigger: {
  //         trigger: aboutUsContainerRef,
  //         start: "top-=20px bottom-=100px",
  //         end: "top+=20px bottom-=200px",
  //         scrub: true,
  //       },
  //     })
  //     .fromTo(
  //       ".about-us-trigger",
  //       {
  //         x: "2500",
  //         opacity: 0,
  //         transformOrigin: "right",
  //         transition: "all 0.5s",
  //         delay: 2,
  //         width: "0%",
  //       },
  //       {
  //         x: "0",
  //         width: "100%",
  //         opacity: 1,
  //         transition: "all 0.5s",
  //         delay: 2,
  //       }
  //     )
  //     .fromTo(
  //       ".text-item",
  //       {
  //         x: "-1500",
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
  // }, [aboutUsContainerRef]);

  return (
    <Container fluid className='p-0'>
      <Row>
        <Col
          style={{
            minHeight: '650px',
            overflow: 'hidden',
            marginBottom: '-2px',
          }}
          className='d-flex flex-column position-relative'
        >
          <div
            style={{
              backgroundImage: `url(${PUBLIC_FILE_URL}/bg-about-us.png?fit=crop&min-h=650&auto=format)`,
            }}
            className='img-bg-container about-us-trigger'
          />

          <Container
            fluid='xl'
            className='d-flex flex-grow-1 px-4 py-5 my-5 z-2 flex-column justify-content-center text-item'
            style={{height: '100%'}}
          >
            <Row className=''>
              <Col className='flex-column'>
                <Container fluid='xl' className='px-0'>
                  <Row className='mb-4'>
                    <Col md={9} lg={7} sm={8} xs={10}>
                      <DraftJsRenderer isAboutUs>{content?.description}</DraftJsRenderer>
                    </Col>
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

export default AboutUs
