import { gql } from "@apollo/client";

export const User_REGISTER_MUTATION = gql`
mutation UserRegistration($registrationInput: UserRegistrationInput!) {
  userRegistration(registration: $registrationInput) {
    message
    token
  }
}
`;

export const Update_User_MUTATION = gql`
  mutation UpdateUser($updateUserInput: UpdateUserDto!) {
    UpdateUser(updateUserInput: $updateUserInput) {
      id
    }
  }
`;