import {PUBLIC_FILE_URL} from '@/config/env'
import {FaqModel} from '@/data/types/Faq'
import {DraftJsRenderer} from '@/utils/DraftJsRenderer'
import {montserrat, monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import Image from 'next/image'
import {useMemo} from 'react'
import {Accordion, Button, Col, Container, Row} from 'react-bootstrap'

export const FAQ_DATA: any[] = [
  {
    name: 'How do I update my account information?',
    description: 'Lorem ipsum',
  },
  {
    name: 'What payment methods are accepted?',
    description:
      'Major credit and debit cards like Visa, MasterCard, and American Express, as well as digital payment options like Paypal and Apple Pay.',
  },
  {
    name: 'How can I track my order?',
    description:
      'Major credit and debit cards like Visa, MasterCard, and American Express, as well as digital payment options like Paypal and Apple Pay.',
  },
  {
    name: 'How do I reset my password?',
    description:
      'Major credit and debit cards like Visa, MasterCard, and American Express, as well as digital payment options like Paypal and Apple Pay.',
  },
]

interface FaqSectionProps {
  faq?: FaqModel[]
}

const FaqSection = ({faq}: FaqSectionProps) => {
  const renderAccordionItems = useMemo(() => {
    return faq?.map((_faq, i) => (
      <Accordion.Item key={i} eventKey={i.toString()} className='mb-3'>
        <Accordion.Header className={`${montserrat.className} ${i !== 0 ? 'border-top' : ''}`}>
          {_faq.name}
        </Accordion.Header>
        <Accordion.Body className={`${robotoCondensed.className} faq-body-text`}>
          <DraftJsRenderer>{_faq.description}</DraftJsRenderer>
        </Accordion.Body>
      </Accordion.Item>
    ))
  }, [faq])

  return (
    <Container fluid className='px-0 bg-white'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row className='text-center'>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} mb-2 text-black`}>
                  FREQUENTLY
                </h1>
              </Col>
            </Row>
            <Row className='text-center mb-xl-5 mb-3'>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} text-black mb-4`}>
                  ASK QUESTIONS
                </h1>
              </Col>
            </Row>
            <Row className='text-center'>
              <Col xl={12} xs={12}>
                <Accordion className=' mb-5'>{renderAccordionItems}</Accordion>
              </Col>
            </Row>
            <Row style={{marginBottom: '-100px', zIndex: 1}} className='position-relative mt-5'>
              <Col style={{borderRadius: '15px'}} xl={12} className='ms-2 bg-bottom-card'>
                <div
                  style={{
                    borderRadius: '15px',
                    justifyContent: 'space-between',
                  }}
                  className='d-flex'
                >
                  <div className='p-5'>
                    <h3 className={`${monumentExtendedRegular.className} text-white mb-4`}>
                      NOMINATE YOUR CONTENT!
                    </h3>
                    <h3 className={`${monumentExtendedRegular.className} text-white mb-4`}>
                      GET GLOBAL RECOGNIZATION
                    </h3>
                    <Button
                      type='button'
                      onClick={() => {}}
                      style={{
                        background: 'linear-gradient(90deg, #3F3F85 0%, #8D58B8 92.74%)',
                        borderRadius: '20px',
                        border: 'none',
                      }}
                      className={`${monumentExtendedRegular.className} text-white px-4 my-auto h-50px`}
                    >
                      SUBMIT NOMINATION NOW
                    </Button>
                  </div>
                  <div className='d-none d-sm-block d-lg-block d-md-block d-xl-block'>
                    <Image
                      style={{
                        borderTopRightRadius: '15px',
                        borderBottomRightRadius: '15px',
                        //   width: '40%',
                        //   position: 'absolute',
                        height: '100%',
                        width: '100%',
                        right: '0px',
                        // height: 'auto',
                        top: '0px',
                      }}
                      // src={`/static/images/1b-awards/nominate-bottom-img.png`}
                      src={`${PUBLIC_FILE_URL}/nominate-bottom-img.png`}
                      height={250}
                      width={200}
                      className='img-fluid '
                      alt={`Inspire`}
                      loading='lazy'
                    />
                  </div>
                </div>
                {/* <div className='' style={{float: 'right'}}>
                  <Image
                    style={{
                      borderTopRightRadius: '15px',
                      borderBottomRightRadius: '15px',
                      //   width: '40%',
                      //   position: 'absolute',
                      right: '0px',
                      height: 'auto',
                      top: '0px',
                    }}
                    // src={`/static/images/1b-awards/nominate-bottom-img.png`}
                    src={`${PUBLIC_FILE_URL}/nominate-bottom-img.png`}
                    height={250}
                    width={200}
                    className='img-fluid '
                    alt={`Inspire`}
                    loading='lazy'
                  />
                </div> */}
              </Col>
              {/* <Col xl={3} className='position-relative align-content-center'></Col> */}
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default FaqSection
