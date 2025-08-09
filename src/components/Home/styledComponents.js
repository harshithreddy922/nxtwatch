import styled from 'styled-components'

export const HomePageContainer = styled.div`
display:flex;
flex-direction:row;
height:85%;
`

export const BannerContainer = styled.div`
background-image:url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
width:100%;
background-size:cover;
height:200px;
display:${props => props.display};
justify-content:space-between;
padding:20px;

`

export const BannerLeftPart = styled.div`
width:50%;
`

export const BannerRightPart = styled.div`
display:flex;
justify-content:flex-end;
`

export const BannerImage = styled.img`
width:80px;
height:30px;
`
export const BannerButton = styled.button`
padding-left:10px;
padding-right:10px;
padding-top:5px;
padding-bottom:5px;
border:1px solid #000000;
color:#000000;
background:none;
`
export const BannerText = styled.p`
font-family:'Roboto';
font-size:15px;
color:#000000;
`

export const BannerCloseButton = styled.button`
border:none;
background:none;
height:25px;
`

export const HomeVideosContainer = styled.div`
width:80%;
background-color:#f4f4f4;
padding:20px;
`

export const InputContainer = styled.div`
display:flex;
flex-direction:row;
margin-bottom:30px;
`

export const SearchInputEl = styled.input`
width:40%;
height:30px;
padding:10px;
background-color:white;
border-color:#cccccc;
border-width:2px;
border-style:solid;
outline:none;
`
export const SearchButton = styled.button`
background-color: #f4f4f4;
width:50px;
border-width:2px;
border-style:solid;
border-color:#cccccc;
border-left-width:0px;
cursor:pointer;
outline:none;
padding:4px;
padding-bottom:5px;
padding-top:3px;
`
export const VideosCardContainer = styled.div`
width:100%;
display:flex;
flex-wrap:wrap;
justify-content:flex-start;
`
export const LoaderContainer = styled.div`
display:flex;
justify-content:center;
align-items:center;
min-height:80vh;

`
export const NoVideosImage = styled.img`
width:100%;

`
export const NoResultsHeading = styled.h1`
font-family:'Roboto';
color:#000000;

`
export const NoResultPara = styled.p`
font-family:'Roboto';
color:#000000;

`
export const NoResultsButton = styled.button`
font-family:'Roboto';

`
