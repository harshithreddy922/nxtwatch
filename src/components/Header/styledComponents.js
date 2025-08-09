import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const NavbarHeader = styled.nav`
width:100%;
height:15%;
padding:15px;
display:flex;
flex-direction:row;
justify-content:space-between;
background-color:${props => props.bgColor}
`

export const HeaderLogo = styled.img`
width:30%;
margin-bottom:20px;
margin-top:20px;
margin-left:30px;
`

export const ActionsContainer = styled.div`
width:30%;
padding:5px;
display:flex;
flex-direction:row;
align-items:center;
justify-content:flex-end;
margin-right:35px;

`
export const ProfileImage = styled.img`
width:40px;
margin-right:30px;
`
export const LogoutButton = styled.button`
width:100px;
height:30px;
color:${props => props.color};
border-radius:5px;
background-color:${props => props.bgColor};
border-width:2px;
border-style:solid;
border-color:${props => props.color};
font-family:'Roboto';
font-size:15px;
font-weight:bold;
cursor:pointer;
outline:none;
`
export const ThemeButton = styled.button`
background:none;
border:none;
margin-right:10px;

`
export const ModalContainer = styled.div`
display:flex;
flex-direction:column;
justify-content:space-between;
height:150px;
width:250px;
background-color:#cbd5e1;
border-radius:10px;
padding:20px;

`
export const CloseButton = styled.button`
background-color:transparent;
border:1px solid grey;
padding:8px;
padding-right:12px;
padding-left:12px;
color:grey;
margin:12px;
outline:none;
cursor:pointer;
 border-radius:6px;
 font-family:'Roboto';
 font-weight:bold;
 font-size:12px;

`
export const ConfirmButton = styled.button`
align-self:flex-end;
background-color:#3b82f6;
color:white;
padding:8px;
padding-right:12px;
padding-left:12px;
border:1px solid #3b82f6;
margin:10px;
outline:none;
cursor:pointer;
border-radius:6px;
 font-family:'Roboto';
 font-weight:bold;
 font-size:12px;

`
export const ModalDesc = styled.p`
font-family:'Roboto';
font-size:15px;
margin:10px;
color:black;
text-align:center;


`
export const ButtonsContainer = styled.div`
display:flex;
flex-direction:row;
justify-content:space-between;

`
export const LogoLink = styled(Link)`
text-decoration:none;

`
