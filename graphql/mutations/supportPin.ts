import { gql } from "@apollo/client";

export const Support_pin_MUTATION = gql`
mutation {
    support {
      message
      otp
    }
  }
`;