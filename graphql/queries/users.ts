import { gql } from "@apollo/client";

export const User_Me_Query = gql`
  query GetCurrentUser {
    GetCurrentUser {
      id
      userName
      userImage
      email
      firstName
      lastName
      gender
      phoneNo
      dateOfBirth
      currentRole
    }
  }
`;