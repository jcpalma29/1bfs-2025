import {TableActionModalProps} from '@/hooks/useTableActionModal'
import {Button, Col, Container, Modal, Row, Spinner} from 'react-bootstrap'
import {KTSVG} from '../icon/KSTVG'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {useCallback} from 'react'
import {useRouter} from 'next/router'
import {ProductCategory} from '@/data/types/ProductCategory'

export interface SelectTicketModalProps extends TableActionModalProps {
  loading: boolean
  productCategory?: ProductCategory[]
}

export const PROD_LIST = [
  {
    name: 'CONTENT TRACK',
    description:
      'Dive into strategies for storytelling, audience growth brand-building to amplify your reach.',
    price: 'SOLD OUT',
    bg: 'linear-gradient(90.01deg, #93D3EF 0.86%, #B86EC7 100%)',
    isDisable: true,
  },
  {
    name: 'TECHNOLOGY TRACK',
    description:
      'Explore the latest in AI, media tools, and tech innovations shaping the future of content.',
    price: 'SOLD OUT',
    bg: 'linear-gradient(90deg, #F4D6BA 0%, #E47798 100%)',
    isDisable: true,
  },
  {
    name: 'ECONOMY TRACK',
    description: 'Learn how to monetize your creativity and build sustainable revenue streams.',
    price: 'SOLD OUT',
    bg: 'linear-gradient(90deg, #EFE0B2 0%, #A3BF82 100%)',
    isDisable: true,
  },
  {
    name: 'ALL 3 TRACKS',
    description: 'Learn how to monetize your creativity and build sustainable revenue streams.',
    price: 'SOLD OUT',
    bg: '#b8b3b3',
    isDisable: true,
  },
]

const SelectTicketModal = ({isOpen, onClose, loading, productCategory}: SelectTicketModalProps) => {
  const router = useRouter()

  const bookNow = useCallback(
    (name: string) => {
      const findInd =
        productCategory &&
        productCategory.length &&
        productCategory?.findIndex((item) => item.name === 'TRACK ACCESS')
      let xlink = ''
      if (productCategory?.length && findInd && findInd > -1) {
        const products = productCategory[findInd].products
        switch (name) {
          case 'CONTENT TRACK':
            const _prod = products.find((item) => item.name === 'CONTENT')
            xlink = _prod ? `${_prod.code}-${_prod.name.replaceAll(' ', '-').toLowerCase()}` : ''
            break

          case 'TECHNOLOGY TRACK':
            const _prod1 = products.find((item) => item.name === 'TECHNOLOGY')
            xlink = _prod1 ? `${_prod1.code}-${_prod1.name.replaceAll(' ', '-').toLowerCase()}` : ''
            break

          case 'ECONOMY TRACK':
            const _prod2 = products.find((item) => item.name === 'ECONOMY')
            xlink = _prod2 ? `${_prod2.code}-${_prod2.name.replaceAll(' ', '-').toLowerCase()}` : ''
            break
        }
        router.push(`/tickets/${xlink}`)
      }
    },
    [router, productCategory]
  )

  return (
    <Modal show={isOpen} onHide={onClose} fullscreen={'sm-down'} backdrop='static' keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title className='d-flex gap-2'>
          <KTSVG path='/static/images/icons/socialMedia/standard-ticket.svg' />
          <div className=''>
            <h4 className={`${monumentExtendedRegular.className} mb-0`}>STANDARD</h4>
            <span className={`${robotoCondensed.className} fs-15px`}>Select your own track</span>
          </div>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <h6 className={`${robotoCondensedBold.className} mb-0`}>
          SELECT THE TRACK YOU WANT TO BOOK FOR SUMMIT
        </h6>
        <Container className='mt-2'>
          {PROD_LIST.map((item, i) => {
            return (
              <Row key={`${item.name}-${i}`} className='mb-2'>
                <Col
                  style={{
                    borderRadius: '5px',
                  }}
                  className='border d-flex px-1'
                >
                  <div className='p-2 pe-3'>
                    <h6 className={`${robotoCondensedBold.className} mb-1`}> {item.name}</h6>
                    <div className={`${robotoCondensed.className} fs-12px`}>{item.description}</div>
                  </div>
                  <div className={`${robotoCondensedBold.className} flex-grow-1 d-flex`}>
                    {item.price === 'SOLD OUT' ? (
                      <div className='d-flex align-items-center me-2'>
                        <span className={`${robotoCondensedBold.className} mb-0 fs-20px me-2`}>
                          SOLD
                        </span>
                        <span className={`${robotoCondensedBold.className} mb-0 fs-20px`}>OUT</span>
                      </div>
                    ) : (
                      <div className='d-flex align-items-center me-2'>
                        <span className={`${robotoCondensedBold.className} mb-0 mt-2 me-1 fs-10px`}>
                          AED
                        </span>
                        <span className={`${robotoCondensedBold.className} mb-0 fs-20px`}>
                          {item.price}
                        </span>
                      </div>
                    )}
                    <Button
                      type='button'
                      onClick={() => bookNow(item.name)}
                      className={`px-3 my-auto border-0 text-black fs-10px`}
                      style={{
                        background: `${item.bg}`,
                        height: '35px',
                      }}
                      disabled={item.isDisable}
                    >
                      {loading && (
                        <Spinner className='me-2' animation='grow' size='sm' variant='secondary' />
                      )}
                      <span className={`${monumentExtendedRegular.className} text-black me-1`}>
                        BOOK
                      </span>
                      <span className={`${monumentExtendedRegular.className} text-black `}>
                        NOW
                      </span>
                    </Button>
                  </div>
                </Col>
              </Row>
            )
          })}
        </Container>
      </Modal.Body>
      <Modal.Footer>
        {/* <Button variant='secondary' onClick={onClose}>
          Close
        </Button>
        <Button variant='primary'>Understood</Button> */}
      </Modal.Footer>
    </Modal>
  )
}

export default SelectTicketModal
