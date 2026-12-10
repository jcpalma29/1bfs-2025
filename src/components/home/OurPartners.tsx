import {Partner} from '@/data/types/Partner'
import {monumentExtendedRegular} from '@/utils/Fonts'
import {getFileUrl} from '@/utils/FileUrl'
import Link from 'next/link'
import {useMemo} from 'react'
import Image from 'next/image'
import {Col, ColProps, Container, Row} from 'react-bootstrap'

interface SectionProps {
  partners?: Partner[]
}

interface PartnerGroupConfig {
  slug: string
  logoSize: number
  colProps: Pick<ColProps, 'xs' | 'sm' | 'lg'>
}

const PARTNER_GROUPS: PartnerGroupConfig[] = [
  {slug: 'Sponsors', logoSize: 200, colProps: {xs: 4, sm: 3, lg: 2}},
  {slug: 'Strategic Partners', logoSize: 150, colProps: {xs: 4, sm: 3, lg: 'auto'}},
  {slug: 'Partners', logoSize: 150, colProps: {xs: 4, sm: 3, lg: 2}},
  {slug: 'Supporters', logoSize: 200, colProps: {xs: 6, sm: 4, lg: 3}},
]

const PartnerLogo = ({partner, size}: {partner: Partner; size: number}) => {
  const image = (
    <Image
      alt={partner.name}
      src={getFileUrl(partner.photo?.slug, `w=${size}&h=${size}&auto=format`)}
      className='img-fluid partner-logo'
      width={size}
      height={size}
      loading='lazy'
    />
  )

  if (!partner.link) return image

  return (
    <Link href={partner.link} target='_blank' rel='noopener noreferrer' aria-label={partner.name}>
      {image}
    </Link>
  )
}

const OurPartners = ({partners}: SectionProps) => {
  const groups = useMemo(
    () =>
      PARTNER_GROUPS.map((config) => ({
        ...config,
        items: partners?.filter((item) => item.partnerCategory?.slug === config.slug) ?? [],
      })).filter((group) => group.items.length > 0),
    [partners]
  )

  if (!groups.length) return null

  return (
    <Container fluid className='partner-animation px-0'>
      {groups.map((group) => (
        <Row key={group.slug}>
          <Col>
            <Container fluid='xl' className='p-4 mt-5'>
              <Row>
                <Col className='text-center'>
                  <h1 className={`${monumentExtendedRegular.className} mb-4 partner-header`}>
                    {(group.items[0].partnerCategory?.name ?? group.slug).toUpperCase()}
                  </h1>
                </Col>
              </Row>
              <Row className='d-flex justify-content-center'>
                {group.items.map((partner) => (
                  <Col
                    key={partner.code ?? partner.name}
                    {...group.colProps}
                    className='align-content-center align-self-center text-center px-sm-3 mb-4'
                  >
                    <PartnerLogo partner={partner} size={group.logoSize} />
                  </Col>
                ))}
              </Row>
            </Container>
          </Col>
        </Row>
      ))}
    </Container>
  )
}

export default OurPartners
