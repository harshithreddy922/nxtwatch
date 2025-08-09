import Cookies from 'js-cookie'
import {Component} from 'react'
import Header from '../Header'
import SideBar from '../SideBar'
import GamingVideoCard from '../GamingVideoCard'

import {
  GamingPageContainer,
  GamingHeading,
  GamingVideosContainer,
  GamingTitleContainer,
} from './styledComponents'

class Gaming extends Component {
  state = {gamingVideosData: []}

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    const url = 'https://apis.ccbp.in/videos/gaming'
    const jwtToken = Cookies.get('jwt_token')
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
        thumbnailUrl: eachVideo.thumbnail_url,
        title: eachVideo.title,
        viewCount: eachVideo.view_count,
      }))
      this.setState({gamingVideosData: updatedData})
    }
  }

  render() {
    const {gamingVideosData} = this.state
    console.log(gamingVideosData)
    return (
      <>
        <Header />
        <GamingPageContainer>
          <SideBar />
          <GamingTitleContainer>
            <GamingHeading>Gaming</GamingHeading>
            <GamingVideosContainer>
              {gamingVideosData.map(eachVideo => (
                <GamingVideoCard details={eachVideo} key={eachVideo.id} />
              ))}
            </GamingVideosContainer>
          </GamingTitleContainer>
        </GamingPageContainer>
      </>
    )
  }
}
export default Gaming
