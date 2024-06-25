import { gql } from "@apollo/client";
export const File_Upload_MUTATION = gql`
  mutation uploadFile($file: Upload!, $purpose: Int!) {
    uploadFile(file: $file, purpose: $purpose)
  }
`;       