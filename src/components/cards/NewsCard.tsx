import {getFileUrl} from '@/utils/FileUrl'
import {News} from '@/data/types/News'
import {robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import moment from 'moment'
import Image from 'next/image'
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
    return getFileUrl(
      news?.thumbnail ? news?.thumbnail.slug : '1bfs-default.png',
      'fit=crop&w=280&h=200&auto=format'
    )
  }, [news?.thumbnail])

  const onClickCard = (news: News) => {
    const newsTitle = news.name.replaceAll(' ', '-').toLowerCase().trim()
    const newsInfo = `${news.code}-${newsTitle}`
    if (news.isWeblink) {
      window.open(news.link)
    } else {
      router.push(`/news/${newsInfo}`)
    }
  }

  return (
    <Card className='news-card bg-white' onClick={() => onClickCard(news)}>
      <Container>
        <Row>
          <Col className='p-0'>
            <Image
              src={imageUrl}
              alt={`${news?.name}`}
              height={200}
              width={280}
              className='card-img img-fluid'
              loading='lazy'
              style={{
                borderTopLeftRadius: '5px',
                borderTopRightRadius: '5px',
                borderBottomLeftRadius: 0,
                borderBottomRightRadius: 0,
              }}
            />
          </Col>
        </Row>
      </Container>
      <Card.Footer className='bg-white ps-0 h-100 pt-3'>
        {news?.publishedAt && (
          <h5 className={`${robotoCondensedBold.className} mb-2`}>
            {moment(news.publishedAt).format('DD MMMM YYYY').toUpperCase()}
          </h5>
        )}
        <h3 className={`${robotoCondensed.className} fs-4 news-title`}>{`${news?.name}`}</h3>
      </Card.Footer>
    </Card>
  )
}

export default NewsCard
