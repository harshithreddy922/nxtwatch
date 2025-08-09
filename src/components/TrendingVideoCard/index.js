import {Link} from 'react-router-dom'

import {
  TrendingVideoCardContainer,
  ThumbnailUrl,
  TitleAndViewsContainer,
  Title,
  ChannelName,
  ViewsCount,
} from './styledComponents'

const TrendingVideoCard = props => {
  const {details} = props
  const {thumbnailUrl, title, viewCount, channel, id} = details
  return (
    <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
      <TrendingVideoCardContainer>
        <ThumbnailUrl src={thumbnailUrl} alt={title} />
        <TitleAndViewsContainer>
          <Title>{title}</Title>
          <ChannelName>{channel.name}</ChannelName>
          <ViewsCount>{viewCount} views</ViewsCount>
        </TitleAndViewsContainer>
      </TrendingVideoCardContainer>
    </Link>
  )
}
export default TrendingVideoCard
