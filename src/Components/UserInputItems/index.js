import {UserInputItem, ListOfInputs} from './styledComponents'

const UserInputItems = props => {
  const {userInputDetails} = props
  const {userEnteredText, textLength} = userInputDetails

  return (
    // FIX: Ensure this maps to an HTML <li> element
    <UserInputItem>
      {/* FIX: This maps to an HTML <p> element to display the text and length */}
      <ListOfInputs>
        {userEnteredText} : {textLength}
      </ListOfInputs>
    </UserInputItem>
  )
}

export default UserInputItems

/*
import {UserInputItem, ListOfInputs} from './styledComponents'

const UserInputItems = props => {
  const {userInputDetails} = props
  const {userEnteredText, textLength} = userInputDetails

  return (
    <UserInputItem>
      <ListOfInputs>
        {userEnteredText} : {textLength}
      </ListOfInputs>
    </UserInputItem>
  )
}

export default UserInputItems
*/