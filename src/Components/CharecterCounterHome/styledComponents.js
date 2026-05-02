import styled from 'styled-components'

export const AppContainer = styled.div`
    display :flex;
    flex-direction : row;
    justify-content: flex-start;
    background-color : #0f172a;
    background-size: cover;
    height : 100vh;
`
export const AppLeftPannel = styled.div``

export const InfoCardContainer = styled.div`
    display :flex;
    flex-direction : column;
    justify-content: flex-start;
    background-color : #ffc533;
    background-size: cover;
    height : 100vh;
    width : 50vw;
`
export const TitleContainer = styled.div`
    display :flex;
    flex-direction : row;
    align-items : center;
    justify-content: center;
    background-color : #ffbf1f;
    background-size: cover;
    height : 30vh;
    width : 50vw;
`
export const Title = styled.h1`
    font-family : 'Roboto';
    font-size : 35px;
    color :  #272c47;
    font-weight : bold;
    margin : 10px;
`
export const UserInputList = styled.ul`

    display :flex;
    flex-direction : column;
    align-items : center;
    justify-content: center;
    list-style-type : none;
    list-style: none;
    margin-top: 5%;
`
export const AppRightPannel = styled.div`
     display :flex;
    flex-direction : column;
    align-items : center;
    justify-content: flex-end;
    margin-left : 16%;
    margin-bottom : 30%;
`
export const AppName = styled.h1`
    font-family : 'Roboto';
    font-size : 30px;
    color :  #ffbf1f;
    font-weight : bold;
    margin-bottom : 7%;
`
export const UserInputContainer = styled.form`
    display :flex;
    flex-direction : row;
    align-items : center;
    justify-content: center;
    
`

export const UserInput = styled.input`
    font-family : 'Roboto';
    font-size : 14px;
    color :  ##475569;
    font-weight : bold;
    padding-left : 10px;
    height : 33px;
    width : 320px;
    border-radius : 5px;
    border: 2px solid #334155;
    margin-right : 10px;
`
export const CustomButton = styled.button`
    font-family : 'Roboto';
    font-size : 12px;
    color :  ##475569;
    font-weight : bold;
    background-color :  #ffc533;
    background-size : cover;
    padding-left : 10px;
    height : 33px;
    width : 55px;
    border-radius : 5px;
    border: none;
    margin-right : 10px;
    cursor:pointer;
`
export const EmptyImage = styled.img`

    height : 40vh;
    width : 35vw;
    margin-top : 20px;
`
