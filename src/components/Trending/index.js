import {Component} from 'react'
import Cookies from 'js-cookie'
import {
  TrendingPageContainer,
  TrendingVideosContainer,
  TrendingHeadingContainer,
  TrendingHeading,
} from './styledComponents'

import Header from '../Header'
import SideBar from '../SideBar'
import TrendingVideoCard from '../TrendingVideoCard'

class Trending extends Component {
  state = {trendingVidoesData: []}

  componentDidMount() {
    this.getTrendingVideosData()
  }

  getTrendingVideosData = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/videos/trending'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const updatedData = data.videos.map(eachVideo => ({
        id: eachVideo.id,
        publishedAt: eachVideo.published_at,
        thumbnailUrl: eachVideo.thumbnail_url,
        title: eachVideo.title,
        viewCount: eachVideo.view_count,
        channel: {
          name: eachVideo.channel.name,
          profileImageUrl: eachVideo.channel.profile_image_url,
        },
      }))
      this.setState({trendingVidoesData: updatedData})
    }
  }

  render() {
    const {trendingVidoesData} = this.state
    console.log(trendingVidoesData)
    return (
      <>
        <Header />
        <TrendingPageContainer>
          <SideBar />
          <TrendingVideosContainer>
            <TrendingHeadingContainer>
              <TrendingHeading>Trending</TrendingHeading>
            </TrendingHeadingContainer>
            {trendingVidoesData.map(eachVideo => (
              <TrendingVideoCard details={eachVideo} key={eachVideo.id} />
            ))}
          </TrendingVideosContainer>
        </TrendingPageContainer>
      </>
    )
  }
}
export default Trending
