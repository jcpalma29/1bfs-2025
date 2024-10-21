import {PUBLIC_FILE_URL} from '@/config/env'
import {News} from '@/data/types/News'
import {robotoCondensed} from '@/utils/Fonts'
import moment from 'moment'
import {useRouter} from 'next/router'
import React, {useMemo} from 'react'
import {Card, Col, Container, Row} from 'react-bootstrap'

interface SpeakerProps {
  news: News
  idx?: number
}
const NewsCard = ({news}: SpeakerProps) => {
  const router = useRouter()
  const imageUrl = useMemo(() => {
    if (news?.thumbnail) {
      return `${PUBLIC_FILE_URL}/${news?.thumbnail.slug}?fit=crop&w=278&h=230`
    }
  }, [news?.thumbnail])

  const onClickCard = (code: string) => {
    // router.push(`/news/${code}`)
  }

  return (
    <Card
      style={{
        minWidth: '280px',
        minHeight: '200px',
        borderWidth: 0,
      }}
      className='no-hover mb-4'
      onClick={() => onClickCard(news.code)}
    >
      <Container className='mb-0 px-0 flex-1'>
        <Row>
          <Col>
            <Container className='p-0'>
              <Row className=''>
                <Col className='d-flex flex-1'>
                  <Card.Img
                    variant='top'
                    src={imageUrl}
                    height={230}
                    alt={`${news?.name}`}
                    style={{
                      borderTopLeftRadius: '5px',
                      borderTopRightRadius: '5px',
                      objectFit: 'cover',
                    }}
                  />
                </Col>
              </Row>
            </Container>
            <Card.Body className='bg-white ps-0'>
              <Card.Text className={`${robotoCondensed.className} fs-15px`}>
                {moment(news?.updatedAt).format('DD MMMM YYYY')}
              </Card.Text>
              <Card.Title className={`${robotoCondensed.className} mb-0`}>
                {`${news?.name}`}
              </Card.Title>
            </Card.Body>
          </Col>
        </Row>
      </Container>
    </Card>
  )
}

export default NewsCard
