import { gql } from "@apollo/client";

export const GET_TAXES = gql`
query GetTaxes {
    taxes {
      id
      childtaxId
      taxName
      childTaxes
      taxComputation
      taxAmount
      fiscalPositioning
      active
      isVisibleToVendor
    }
  }
`;
