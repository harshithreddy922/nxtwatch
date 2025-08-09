import styled from 'styled-components'

export const LoginPageContainer = styled.div`
display:flex;
flex-direction:row;
justify-content:center;
align-items:center;
height:100vh;
`
export const LoginForm = styled.form`
height:50%;
width:25%;
border-radius:5px;
box-shadow:0px 0px 10px 10px  #d7dfe9;
padding:15px;
display:flex;
flex-direction:column;
align-items:center;
`
export const WebsiteLogo = styled.img`
width:40%;
margin-bottom:20px;
margin-top:20px;
`
export const InputContainer = styled.div`
width:100%;
display:flex;
flex-direction:column;
`
export const LabelEl = styled.label`
font-size:15px;
color:#475569;
font-family:'Roboto';
`
export const InputEl = styled.input`
width:100%;
height:30px;
margin-bottom:15px;
`
export const ShowPasswordContainer = styled.div`
display:flex;
flex-direction:row;
align-self:flex-start;
margin-top:0px;
`
export const Checkbox = styled.input`
width:14px;
`
export const ShowPasswordPara = styled.p`
font-size:15px;
color:#202020;
font-family:'Roboto';

`
export const LoginButton = styled.button`
background-color:#3b82f6;
border-radius:5px;
width:100%;
height:10%;
outline:none:
font-family:'Roboto';
font-weight:bold;
border-width:0px;
color:#ffffff;
cursor:pointer;
`
export const ErrorMsg = styled.p`
color:#ff0000;
font-family:'Roboto';
font-size:12px;
align-self:flex-start;
`
