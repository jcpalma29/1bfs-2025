import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import Image from 'next/image'
import {useEffect, useState} from 'react'
import {Col, Container, Row} from 'react-bootstrap'

const JorneyScrollingSection = () => {
  const [active1st, setActive1st] = useState<boolean>(false)
  const [active2nd, setActive2nd] = useState<boolean>(false)
  const [active3rd, setActive3rd] = useState<boolean>(false)
  const [active4th, setActive4th] = useState<boolean>(false)
  const [active5th, setActive5th] = useState<boolean>(false)

  useEffect(() => {
    const sections = document.querySelectorAll('div')
    window.onscroll = () => {
      sections.forEach((section) => {
        const sectionTop = section.offsetTop
        if (scrollY >= sectionTop - 300) {
          if (section.getAttribute('id') === 'sectionx-first') {
            setActive1st(true)
            setActive2nd(false)
          }
          if (section.getAttribute('id') === 'sectionx-second') {
            setActive2nd(true)
            setActive3rd(false)
          }
          if (section.getAttribute('id') === 'sectionx-third') {
            setActive3rd(true)
            setActive4th(false)
          }
          if (section.getAttribute('id') === 'sectionx-fourth') {
            setActive4th(true)
            setActive5th(false)
          }
          if (section.getAttribute('id') === 'sectionx-fifth') {
            setActive5th(true)
          }
          if (section.getAttribute('id') === 'leave-scroll-area') {
            setActive1st(false)
            setActive2nd(false)
            setActive3rd(false)
            setActive4th(false)
            setActive5th(false)
          }
        }
      })
    }
  }, [])
  return (
    <Container>
      <Row>
        <Col xl={3} xs={12}>
          {/* <div id='list-example' className='list-group'>
            <a className='list-group-item list-group-item-action' href='#list-item-1'>
              Item 1
            </a>
            <a className='list-group-item list-group-item-action' href='#list-item-2'>
              Item 2
            </a>
            <a className='list-group-item list-group-item-action' href='#list-item-3'>
              Item 3
            </a>
            <a className='list-group-item list-group-item-action' href='#list-item-4'>
              Item 4
            </a>
          </div> */}
        </Col>
        <Col xl={9} xs={12} className='' id='sectionx-first'>
          <Row
            style={{
              borderRadius: '15px',
              position: 'relative',
              overflow: 'hidden',
            }}
            className='sectionx journey-bg-green py-5 ps-5 pe-0 mb-3'
          >
            <Col xl={8}>
              <p style={{color: `${active1st ? 'green' : 'red'}`}}>FIRST ACTIVE</p>
              <div>
                <h4 className={`${monumentExtendedRegular.className} text-white mb-2 ps-1`}>
                  1. Nominate Yourself
                </h4>
                <div className='d-flex flex-column ps-4'>
                  <span
                    className={`${robotoCondensed.className} fs-20px economy-gradient-txt mb-4`}
                  >
                    Last date of Nomination: 31 Nov 2024
                  </span>
                  <span
                    style={{color: '#a3a8af'}}
                    className={`${robotoCondensed.className} fs-20px mb-4`}
                  >
                    Nominate by submiting your project <br />
                    sharing your vision, goals, and impact story.
                  </span>
                  <span className={`${robotoCondensed.className} fs-20px economy-gradient-txt`}>
                    <i>#Share your project and its impact with us</i>
                  </span>
                </div>
              </div>
            </Col>
            <Col className='px-0 position-relative' xl={4}>
              <div style={{float: 'right'}} className=''>
                <Image
                  style={{
                    borderRadius: '15px',
                    width: '300px',
                    position: 'absolute',
                    transform: 'rotate(-15deg)',
                    right: '0px',
                  }}
                  src={`/static/images/1b-awards/card-inspire.png`}
                  height={250}
                  width={200}
                  className='img-fluid card-img-top'
                  alt={`Inspire`}
                  loading='lazy'
                />
              </div>
            </Col>
          </Row>

          <Row
            style={{
              borderRadius: '15px',
              background: '#042a36',
            }}
            id='sectionx-second'
            className='sectionx p-5 mb-3'
          >
            <Col md={8} lg={8} xl={8}>
              <p style={{color: `${active2nd ? 'green' : 'red'}`}}>SECOND ACTIVE</p>
              <div>
                <h4 className={`${monumentExtendedRegular.className} text-white mb-2 ps-1`}>
                  2. Shortlisting by Committee
                </h4>
                <div className='d-flex flex-column ps-4'>
                  <span
                    style={{color: '#51ceb2'}}
                    className={`${robotoCondensed.className} fs-20px mb-4`}
                  >
                    Between 1 Dec - 15 Dec 2024
                  </span>
                  <span
                    style={{color: '#a3a8af'}}
                    className={`${robotoCondensed.className} fs-20px mb-4`}
                  >
                    Our team will select the top 10 projects that stand out For their Vision and
                    positive impact
                  </span>
                  <span
                    style={{color: '#51ceb2'}}
                    className={`${robotoCondensed.className} fs-20px `}
                  >
                    <i>#Be Recognize by Experts</i>
                  </span>
                </div>
              </div>
            </Col>
            <Col md={4} lg={4} xl={4} className='position-relative'></Col>
          </Row>

          <Row
            id='sectionx-third'
            style={{
              background: '#102749',
              borderRadius: '15px',
            }}
            className=' p-5 mb-3'
          >
            <Col md={8} lg={8} xl={8}>
              <p style={{color: `${active3rd ? 'green' : 'red'}`}}>THIRD ACTIVE</p>
              <div>
                <h4 className={`${monumentExtendedRegular.className} text-white mb-2 ps-1`}>
                  3. Public Voting for Finalist
                </h4>
                <div className='d-flex flex-column ps-4'>
                  <span
                    style={{color: '#6f4dc7'}}
                    className={`${robotoCondensed.className} fs-20px  mb-4`}
                  >
                    Between 16 Dec - 31 Dec 2024
                  </span>
                  <span
                    style={{color: '#a3a8af'}}
                    className={`${robotoCondensed.className} fs-20px  mb-4`}
                  >
                    Finalize stories will be showcased for public voting <br />
                    helping to bring your project into the spotlight.
                  </span>
                  <span
                    style={{color: '#6f4dc7'}}
                    className={`${robotoCondensed.className} fs-20px  `}
                  >
                    <i>#Engage & Build Your Audience</i>
                  </span>
                </div>
              </div>
            </Col>
            <Col md={4} lg={4} xl={4} className='position-relative'></Col>
          </Row>
          <Row
            id='sectionx-fourth'
            style={{
              borderRadius: '15px',
              background: '#2b1a36',
            }}
            className=' p-5 mb-3'
          >
            <Col md={8} lg={8} xl={8}>
              <p style={{color: `${active4th ? 'green' : 'red'}`}}>FOURTH ACTIVE</p>
              <div>
                <h4 className={`${monumentExtendedRegular.className} text-white mb-2 ps-1`}>
                  4. Top 5 Projects Announcement
                </h4>
                <div className='d-flex flex-column ps-4'>
                  <span className={`${robotoCondensed.className} fs-20px text-white mb-4`}>
                    Announce on 1st Jan 2025
                  </span>
                  <span className={`${robotoCondensed.className} fs-20px text-white mb-4`}>
                    The five highest-voted projects will be announced <br />
                    online, gaining recognition on a global scale.
                  </span>
                  <span className={`${robotoCondensed.className} fs-20px text-white `}>
                    <i>#Global Recognization</i>
                  </span>
                </div>
              </div>
            </Col>
            <Col md={4} lg={4} xl={4} className='position-relative'></Col>
          </Row>
          <Row
            id='sectionx-fifth'
            style={{
              borderRadius: '15px',
              background: '#30232a',
            }}
            className='p-5 mb-3'
          >
            <Col md={8} lg={8} xl={8}>
              <p style={{color: `${active5th ? 'green' : 'red'}`}}>FIFTH ACTIVE</p>
              <div>
                <h4 className={`${monumentExtendedRegular.className} text-white mb-2 ps-1`}>
                  5. Final Deliberation: 1B Award Winner
                </h4>
                <div className='d-flex flex-column ps-4'>
                  <span className={`${robotoCondensed.className} fs-20px text-white mb-4`}>
                    Announce on 13 Jan 2025
                  </span>
                  <span className={`${robotoCondensed.className} fs-20px text-white mb-4`}>
                    The judges will select the ultimate winner in a closed <br />
                    session, to be celebrated at the summit.
                  </span>
                  <span className={`${robotoCondensed.className} fs-20px text-white `}>
                    <i>#1B Award Winner</i>
                  </span>
                </div>
              </div>
            </Col>
            <Col md={4} lg={4} xl={4} className='position-relative'></Col>
          </Row>
        </Col>
      </Row>
    </Container>
  )
}

export default JorneyScrollingSection
