import {Component} from 'react'
import {v4} from 'uuid'
import UserInputItems from '../UserInputItems'

import {
  AppContainer,
  AppLeftPannel,
  InfoCardContainer,
  TitleContainer,
  Title,
  UserInputList,
  AppRightPannel,
  AppName,
  UserInputContainer,
  UserInput,
  CustomButton,
  EmptyImage,
} from './styledComponents'

class CharecterCounterHome extends Component {
  state = {
    userInput: '',
    userInputList: [],
  }

  onChangeUserInput = event => {
    this.setState({userInput: event.target.value})
  }

  onAddUserInput = event => {
    event.preventDefault()

    const {userInput} = this.state

    // FIX: Check if the input is empty or just spaces before adding
    if (userInput.trim() === '') {
      return
    }

    const newUserInput = {
      id: v4(), // FIX: Using unique id from uuid package
      userEnteredText: userInput,
      textLength: userInput.length,
    }

    this.setState(prevState => ({
      userInputList: [...prevState.userInputList, newUserInput],
      userInput: '', // FIX: Updates the input element back to the initial value
    }))
  }

  render() {
    const {userInput, userInputList} = this.state
    
    return (
      <AppContainer>
        <AppLeftPannel>
          <InfoCardContainer>
            <TitleContainer>
              {/* FIX: Removed the <br /> and "..." to strictly match the required text */}
              <Title>Count the characters like a Boss...</Title>
            </TitleContainer>
            
            {/* FIX: Conditionally render EITHER the Image OR the <ul>. 
                This prevents an <img> from rendering inside a <ul>. */}
            {userInputList.length === 0 ? (
              <EmptyImage
                src="https://assets.ccbp.in/frontend/react-js/no-user-inputs-img.png"
                alt="no user inputs"
              />
            ) : (
              <UserInputList>
                {userInputList.map(eachText => (
                  <UserInputItems key={eachText.id} userInputDetails={eachText} />
                ))}
              </UserInputList>
            )}
            
          </InfoCardContainer>
        </AppLeftPannel>
        <AppRightPannel>
          <AppName>Character Counter</AppName>
          <UserInputContainer onSubmit={this.onAddUserInput}>
            <UserInput
              type="text"
              value={userInput}
              placeholder="Enter the Characters here"
              onChange={this.onChangeUserInput}
            />
            <CustomButton type="submit">Add</CustomButton>
          </UserInputContainer>
        </AppRightPannel>
      </AppContainer>
    )
  }
}

export default CharecterCounterHome




/*import {Component} from 'react'
import {v4} from 'uuid'
import UserInputItems from '../UserInputItems'

import {
  AppContainer,
  AppLeftPannel,
  InfoCardContainer,
  TitleContainer,
  Title,
  UserInputList,
  AppRightPannel,
  AppName,
  UserInputContainer,
  UserInput,
  CustomButton,
  EmptyImage,
  UserInputsList,
} from './styledComponents'

class CharecterCounterHome extends Component {
  state = {
    userInput: '',
    userInputList: [],
  }

  onChangeUserInput = event => {
    this.setState({userInput: event.target.value})
  }

  onAddUserInput = event => {
    event.preventDefault()

    const {userInput} = this.state

    const newUserInput = {
      id: v4(),
      userEnteredText: userInput,
      textLength: userInput.length,
    }

    this.setState(prevState => ({
      userInputList: [...prevState.userInputList, newUserInput],
      userInput: '',
    }))
  }

  renderUserInput = () => {
    const {userInputList} = this.state
    return userInputList.length === 0 ? (
      <EmptyImage
        src="https://assets.ccbp.in/frontend/react-js/no-user-inputs-img.png"
        alt="no user inputs"
      />
    ) : (
      <UserInputsList>
        {userInputList.map(eachText => (
          <UserInputItems key={eachText.id} userInputDetails={eachText} />
        ))}
      </UserInputsList>
    )
  }

  render() {
    const {userInput} = this.state
    return (
      <AppContainer>
        <AppLeftPannel>
          <InfoCardContainer>
            <TitleContainer>
              <Title>
                Count the characters like a <br /> Boss...
              </Title>
            </TitleContainer>
            <UserInputList>{this.renderUserInput()}</UserInputList>
          </InfoCardContainer>
        </AppLeftPannel>
        <AppRightPannel>
          <AppName>Character Counter</AppName>
          <UserInputContainer onSubmit={this.onAddUserInput}>
            <UserInput
              type="text"
              value={userInput}
              placeholder="Enter the Characters here"
              onChange={this.onChangeUserInput}
            />
            <CustomButton type="submit">Add</CustomButton>
          </UserInputContainer>
        </AppRightPannel>
      </AppContainer>
    )
  }
}

export default CharecterCounterHome
*/