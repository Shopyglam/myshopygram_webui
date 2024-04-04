import { gql } from "@apollo/client";

export const Check_Username_Availability_MUTATION = gql`
  mutation CheckUsernameAvailability($userNameData: UserName!) {
    checkUsernameAvailabilitySeller(userNameData: $userNameData) {
      message
    }
  }
`;
