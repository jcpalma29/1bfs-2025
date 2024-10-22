import {monumentExtendedRegular} from '@/utils/Fonts'
import {Button, Col, Container, Row} from 'react-bootstrap'
import {useCallback} from 'react'
import NewsCard from '../cards/NewsCard'
import {News} from '@/data/types/News'
import {KTSVG} from '../icon/KSTVG'

interface SectionProps {
  news?: News[]
  isLoading?: boolean
  hasMore?: boolean
  loadMoreSpeakers?: () => void
}

const NewsList = ({news, isLoading, hasMore, loadMoreSpeakers}: SectionProps) => {
  const desktopCardContent = useCallback((_news: News[]) => {
    return _news ? (
      <Row className='g-5'>
        {_news.map((item: any, i: any) => {
          return (
            <Col
              key={i}
              xs={12}
              md={6}
              sm={6}
              lg={4}
              xl={3}
              className='py-4 justify-content-center d-flex'
            >
              <NewsCard news={item} />
            </Col>
          )
        })}
      </Row>
    ) : null
  }, [])

  return (
    <Container fluid className='px-0 bg-white'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid={'xl'}>
            <Row className='mb-5'>
              <Col>
                <h1 className={` ${monumentExtendedRegular.className} mb-4`}>NEWS</h1>
              </Col>
            </Row>
            {news && news.length > 0 ? (
              <>
                {news && desktopCardContent(news)}
                {hasMore && !isLoading && (
                  <div className='d-flex justify-content-center align-items-center py-3'>
                    <Button
                      onClick={loadMoreSpeakers}
                      className='speaker-button border-0 text-white'
                      size='sm'
                    >
                      VIEW MORE
                    </Button>
                  </div>
                )}
                {isLoading && (
                  <div className='d-flex justify-content-center align-items-center py-3'>
                    <h1 className='circle-loader text-primary' />
                  </div>
                )}
              </>
            ) : (
              <Row>
                <Container className='d-flex justify-content-center align-items-center flex-column'>
                  <KTSVG path='/static/icons/stay-tune.svg' />
                  <h1 className={`${monumentExtendedRegular.className} mt-5`}>Stay tuned!</h1>
                </Container>
              </Row>
            )}
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default NewsList
