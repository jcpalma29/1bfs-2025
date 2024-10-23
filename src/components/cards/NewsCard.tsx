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
      return `${PUBLIC_FILE_URL}/${news?.thumbnail.slug}?fit=crop&w=278&h=160`
    }
  }, [news?.thumbnail])

  const onClickCard = (news: News) => {
    let newsInfo: string
    const newsTitle = news.name.replaceAll(' ', '-').toLowerCase()
    if (news?.description) {
      const newsDesc = news.description.replaceAll(' ', '-').toLowerCase()
      newsInfo = `${news.code}-{${newsTitle}}-{${newsDesc}}`
    } else {
      newsInfo = `${news.code}-{${newsTitle}}`
    }
    if (news?.isWeblink && news.link) {
      window.open(news.link)
    } else {
      router.push(`/news/${newsInfo}`)
    }
  }

  return (
    <Card className='news-card' onClick={() => onClickCard(news)}>
      <Container className='mb-0 px-0 flex-1'>
        <Row>
          <Col>
            <Container className='p-0'>
              <Row>
                <Col>
                  <Card.Img
                    src={imageUrl}
                    alt={`${news?.name}`}
                    style={{
                      borderTopLeftRadius: '5px',
                      borderTopRightRadius: '5px',
                    }}
                  />
                </Col>
              </Row>
            </Container>
            <Card.Body className='bg-white ps-0'>
              <Card.Text className={`${robotoCondensed.className} fs-15px mb-0`}>
                {moment(news?.updatedAt).format('DD MMMM YYYY')}
              </Card.Text>
              <Card.Title className={`${robotoCondensed.className}`}>{`${news?.name}`}</Card.Title>
            </Card.Body>
          </Col>
        </Row>
      </Container>
    </Card>
  )
}

export default NewsCard
