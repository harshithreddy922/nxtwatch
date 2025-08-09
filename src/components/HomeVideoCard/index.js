import {Link} from 'react-router-dom'

import {
  HomeVideoCardContainer,
  ThumbnailUrl,
  TitleChannelNameContainer,
  ChannelLogo,
  TitleContainer,
  Title,
  ChannelName,
  ViewsCount,
  PublishedAtPara,
} from './styledComponents'

const HomeVideoCard = props => {
  const {details} = props
  const {thumbnailUrl, title, viewCount, channel, publishedAt, id} = details

  return (
    <Link to={`/videos/${id}`} style={{textDecoration: 'none'}}>
      <HomeVideoCardContainer>
        <ThumbnailUrl src={thumbnailUrl} alt="video thumbnail" />
        <TitleChannelNameContainer>
          <ChannelLogo src={channel.profileImageUrl} alt="channel logo" />
          <TitleContainer>
            <Title>{title}</Title>
            <ChannelName>{channel.name}</ChannelName>
            <ViewsCount>{viewCount} views</ViewsCount>
            <PublishedAtPara>{publishedAt}</PublishedAtPara>
          </TitleContainer>
        </TitleChannelNameContainer>
      </HomeVideoCardContainer>
    </Link>
  )
}
export default HomeVideoCard
