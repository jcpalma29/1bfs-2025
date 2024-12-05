import {PUBLIC_FILE_URL} from '@/config/env'
import {FaqModel} from '@/data/types/Faq'
import {DraftJsRenderer} from '@/utils/DraftJsRenderer'
import {
  montserrat,
  monumentExtendedRegular,
  robotoCondensed,
  robotoCondensedBold,
} from '@/utils/Fonts'
import Link from 'next/link'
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
    return faq
      ?.filter((item) => item.tags?.split(',').includes('1B.AWARDS') || item.tags === '1B.AWARDS')
      .map((_faq, i) => (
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
    <Container fluid className='bg-white'>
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
                <Accordion className=' mb-5 award-acc'>{renderAccordionItems}</Accordion>
              </Col>
            </Row>
            <Row style={{marginBottom: '-110px'}} className='position-relative mt-5 z-1'>
              <Col>
                <div
                  className='h-100 mh-250px br-15px'
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/nominate-bottom-bg.jpg?fit=crop&w=600&h=350)`,
                    backgroundPosition: 'right bottom',
                    backgroundRepeat: 'no-repeat',
                  }}
                >
                  <div className='h-100 bg-bottom-card br-15px px-4 py-5 p-sm-5'>
                    <h3 className={`${monumentExtendedRegular.className} text-white mb-4`}>
                      NOMINATE YOUR CONTENT!
                    </h3>
                    <h3 className={`${robotoCondensed.className} text-white mb-4`}>
                      GET GLOBAL RECOGNIZATION
                    </h3>
                    <Link
                      href={'https://1bfs.typeform.com/to/rblNM6cC'}
                      target='_blank'
                      className={`${robotoCondensedBold.className} inclusive-blink`}
                    >
                      <Button
                        type='button'
                        onClick={() => {}}
                        style={{
                          background: 'linear-gradient(90deg, #3F3F85 0%, #8D58B8 92.74%)',
                          borderRadius: '25px',
                          border: 'none',
                        }}
                        className={`text-white px-4 my-auto h-50px`}
                      >
                        SUBMIT NOMINATION NOW
                      </Button>
                    </Link>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default FaqSection
