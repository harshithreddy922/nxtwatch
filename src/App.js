import {Component} from 'react'
import {Switch, Route} from 'react-router-dom'

import './App.css'
import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import VideoItemDetails from './components/VideoItemDetails'
import SavedVideos from './components/SavedVideos'
import ProtectedRoute from './components/ProtectedRoute'
import Gaming from './components/Gaming'
import ThemeAndVideoContext from './context/ThemeAndVideoContext'

class App extends Component {
  state = {savedVideos: [], isDarkTheme: false}

  toggleTheme = () => {
    this.setState(prevState => ({
      isDarkTheme: !prevState.isDarkTheme,
    }))
  }

  addVideo = video => {
    this.setState(prevState => {
      const isAlreadySaved = prevState.savedVideos.some(
        eachVideo => eachVideo.id === video.id,
      )

      if (isAlreadySaved) {
        return {
          savedVideos: prevState.savedVideos.filter(
            eachVideo => eachVideo.id !== video.id,
          ),
        }
      }
      // Add video
      return {savedVideos: [...prevState.savedVideos, video]}
    })
  }

  render() {
    const {savedVideos, isDarkTheme} = this.state

    return (
      <ThemeAndVideoContext.Provider
        value={{
          savedVideos,
          isDarkTheme,
          toggleTheme: this.toggleTheme,
          addVideo: this.addVideo,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={VideoItemDetails}
          />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
        </Switch>
      </ThemeAndVideoContext.Provider>
    )
  }
}

export default App
