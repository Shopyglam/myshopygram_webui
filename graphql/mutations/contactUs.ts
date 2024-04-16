import { gql } from "@apollo/client";

export const CONTACT_UP_MUTATION = gql`
  mutation SendEmail($usersendemail: SendEmailInput!) {
    customersendemail(usersendemail: $usersendemail) {
      message
    }
  }
`;
