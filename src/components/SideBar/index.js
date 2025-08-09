import {Component} from 'react'
import {Link} from 'react-router-dom'
import {IoHome} from 'react-icons/io5'
import {SiYoutubegaming} from 'react-icons/si'
import {IoMdTrendingUp} from 'react-icons/io'
import {
  SideBarContainer,
  TabsContainer,
  TabContainer,
  TabHeading,
  ContactUsContainer,
  SocialMediaIconsContainer,
  ContactUsHeading,
  ContactUsPara,
  FacebookLogo,
  TwitterLogo,
  LinkedinLogo,
} from './styledComponents'

class SideBar extends Component {
  render() {
    return (
      <SideBarContainer>
        <TabsContainer>
          <Link to='/' style={{textDecoration: 'none'}}>
            <TabContainer>
              <IoHome />
              <TabHeading>Home</TabHeading>
            </TabContainer>
          </Link>
          <Link to='/trending' style={{textDecoration: 'none'}}>
            <TabContainer>
              <IoMdTrendingUp />
              <TabHeading>Trending</TabHeading>
            </TabContainer>
          </Link>
          <Link to='/gaming' style={{textDecoration: 'none'}}>
            <TabContainer>
              <SiYoutubegaming />
              <TabHeading>Gaming</TabHeading>
            </TabContainer>
          </Link>
        </TabsContainer>
        <ContactUsContainer>
          <ContactUsHeading>CONTACT US</ContactUsHeading>
          <SocialMediaIconsContainer>
            <FacebookLogo
              src='https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png'
              alt='facebook logo'
            />
            <TwitterLogo
              src='https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png'
              alt='twitter logo'
            />
            <LinkedinLogo
              src='https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png'
              alt='linked in logo'
            />
          </SocialMediaIconsContainer>
          <ContactUsPara>
            Enjoy! Now to see your channels and recommendations!
          </ContactUsPara>
        </ContactUsContainer>
      </SideBarContainer>
    )
  }
}
export default SideBar
