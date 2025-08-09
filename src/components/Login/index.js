import {Component} from 'react'
import Cookies from 'js-cookie'

import {
  LoginPageContainer,
  LoginForm,
  WebsiteLogo,
  InputContainer,
  LabelEl,
  InputEl,
  ShowPasswordContainer,
  Checkbox,
  ShowPasswordPara,
  LoginButton,
  ErrorMsg,
} from './styledComponents'

class Login extends Component {
  state = {username: '', password: '', errMsg: '', showPassword: false}

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onFailure = errMsg => {
    this.setState({errMsg})
  }

  onSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    const {history} = this.props
    history.replace('/')
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const url = 'https://apis.ccbp.in/login'
    const userDetails = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSuccess(data.jwt_token)
    } else {
      this.onFailure(data.error_msg)
    }
  }

  onToggleShowPassword = () => {
    this.setState(prevState => ({showPassword: !prevState.showPassword}))
  }

  render() {
    const {showPassword, errMsg} = this.state
    const passwordInputType = showPassword ? 'text' : 'password'
    return (
      <LoginPageContainer>
        <LoginForm onSubmit={this.onSubmitForm}>
          <WebsiteLogo
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="website logo"
          />
          <InputContainer>
            <LabelEl htmlFor="username">USERNAME</LabelEl>
            <InputEl
              type="text"
              id="username"
              placeholder="Username"
              onChange={this.onChangeUsername}
            />
          </InputContainer>
          <InputContainer>
            <LabelEl htmlFor="password">PASSWORD</LabelEl>
            <InputEl
              type={passwordInputType}
              id="password"
              placeholder="Password"
              onChange={this.onChangePassword}
            />
          </InputContainer>
          <ShowPasswordContainer>
            <Checkbox type="checkbox" onChange={this.onToggleShowPassword} />
            <ShowPasswordPara>Show Password</ShowPasswordPara>
          </ShowPasswordContainer>
          <LoginButton type="submit">Login</LoginButton>
          {errMsg && <ErrorMsg>*{errMsg}</ErrorMsg>}
        </LoginForm>
      </LoginPageContainer>
    )
  }
}
export default Login
