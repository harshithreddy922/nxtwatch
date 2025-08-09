import {Link} from 'react-router-dom'
import {
  GamingVideoCardContainer,
  ThumbnailUrl,
  Title,
  ViewsCount,
} from './styledComponents'

const GamingVideoCard = props => {
  const {details} = props
  const {title, viewCount, thumbnailUrl, id} = details
  return (
    <GamingVideoCardContainer>
      <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
        <ThumbnailUrl src={thumbnailUrl} alt="video thumbnail" />
        <Title>{title}</Title>
        <ViewsCount>{viewCount} views</ViewsCount>
      </Link>
    </GamingVideoCardContainer>
  )
}
export default GamingVideoCard
