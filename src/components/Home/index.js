import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {AiOutlineSearch, AiOutlineClose} from 'react-icons/ai'

import Cookies from 'js-cookie'

import Header from '../Header'
import SideBar from '../SideBar'
import HomeVideoCard from '../HomeVideoCard'
import FailureView from '../FailureView'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

import {
  HomePageContainer,
  HomeVideosContainer,
  SearchInputEl,
  SearchButton,
  InputContainer,
  VideosCardContainer,
  BannerContainer,
  BannerImage,
  BannerText,
  BannerButton,
  BannerLeftPart,
  BannerRightPart,
  BannerCloseButton,
  LoaderContainer,
  NoVideosImage,
  NoResultsHeading,
  NoResultPara,
  NoResultsButton,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'initial',
  success: 'success',
  failure: 'failure',
  inProgress: 'in_progress',
}

class Home extends Component {
  state = {
    searchInput: '',
    homeVideosData: [],
    apiStatus: apiStatusConstants.initial,
    bannerDisplay: 'flex',
  }

  componentDidMount() {
    this.getHomePageVideos()
  }

  getHomePageVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {searchInput} = this.state
    const url = `https://apis.ccbp.in/videos/all?search=${searchInput}`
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
        publishedAt: eachVideo.published_at,
        thumbnailUrl: eachVideo.thumbnail_url,
        title: eachVideo.title,
        viewCount: eachVideo.view_count,
        channel: {
          name: eachVideo.channel.name,
          profileImageUrl: eachVideo.channel.profile_image_url,
        },
      }))
      this.setState({
        homeVideosData: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onCloseBanner = () => {
    this.setState({bannerDisplay: 'none'})
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearchButton = () => {
    this.getHomePageVideos()
  }

  onRetry = () => {
    this.setState({searchInput: ''}, this.getHomePageVideos())
  }

  renderLoadingView = () => (
    <LoaderContainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </LoaderContainer>
  )

  renderVideosView = () => {
    const {homeVideosData} = this.state
    return (
      <VideosCardContainer>
        {homeVideosData.length === 0 ? (
          <>
            <NoVideosImage
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
              alt="no videos"
            />
            <NoResultsHeading>No Search results found</NoResultsHeading>
            <NoResultPara>
              Try different key words or remove search filter
            </NoResultPara>
            <NoResultsButton type="button" onClick={this.onRetry}>
              Retry
            </NoResultsButton>
          </>
        ) : (
          <>
            {homeVideosData.map(eachVideo => (
              <HomeVideoCard details={eachVideo} key={eachVideo.id} />
            ))}
          </>
        )}
      </VideosCardContainer>
    )
  }

  renderFailureView = () => <FailureView onRetry={this.onRetry} />

  renderHomeVideos = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderVideosView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    const {searchInput, bannerDisplay} = this.state
    return (
      <ThemeAndVideoContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const bgColor = isDarkTheme ? '#181818' : '#f9f9f9'
          const textColor = isDarkTheme ? '#f9f9f9' : '#231f20'
          const display = bannerDisplay === 'flex' ? 'flex' : 'none'

          return (
            <>
              <Header />
              <HomePageContainer>
                <SideBar />
                <HomeVideosContainer data-testid="home" bgColor={bgColor}>
                  <BannerContainer data-testid="banner" display={display}>
                    <BannerLeftPart>
                      <BannerImage
                        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                        alt="nxt watch logo"
                      />
                      <BannerText>
                        Buy Nxt Watch Premium prepaid plans with <br />
                        UPI
                      </BannerText>
                      <BannerButton type="button">GET IT NOW</BannerButton>
                    </BannerLeftPart>
                    <BannerRightPart>
                      <BannerCloseButton
                        data-testid="close"
                        onClick={this.onCloseBanner}
                      >
                        <AiOutlineClose size={25} />
                      </BannerCloseButton>
                    </BannerRightPart>
                  </BannerContainer>
                  <InputContainer>
                    <SearchInputEl
                      type="search"
                      placeholder="Search"
                      onChange={this.onChangeSearchInput}
                      color={textColor}
                      value={searchInput}
                    />
                    <SearchButton
                      data-testid="searchButton"
                      type="button"
                      onClick={this.onClickSearchButton}
                    >
                      <AiOutlineSearch size={20} />
                    </SearchButton>
                  </InputContainer>
                  {this.renderHomeVideos()}
                </HomeVideosContainer>
              </HomePageContainer>
            </>
          )
        }}
      </ThemeAndVideoContext.Consumer>
    )
  }
}
export default Home
