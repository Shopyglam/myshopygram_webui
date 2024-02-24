// import React, { ChangeEvent, useRef } from "react";
// import Avatar from "@mui/material/Avatar";
// import CameraAltIcon from "@mui/icons-material/CameraAlt";
// import { useRouter } from "next/router";
// import styles from "../../../pages/seller/registration/style.module.css";
// import Header from "../../../components/subheader/page";
// import Inputs from "../../../components/input/page";
// import {
//   validateBirthDate,
//   validateCharactersAllowed,
//   validateCharactersLimit,
//   validateEmail,
//   validateNumberLimit,
//   validateOnlyNumbers,
//   validateRequiredField,
// } from "../../../helpers/formValidation";
// import { useState } from "react";
// import {
//   FormControl,
//   FormControlLabel,
//   FormLabel,
//   Radio,
//   RadioGroup,
// } from "@mui/material";
// import { MSButton } from "../../../components/button/page";
// import { accountProfile } from "../../../core/constant";

// export default function UserProfile() {
//   const router = useRouter();
//   const [userNameTouched, setUserNameTouched] = useState(false);
//   const [formData, setFormData] = useState({
//     username: "",
//     firstname: "",
//     lastname: "",
//     email: "",
//     number: "",
//     DateOfBirth: "",
//   });

//   const [formErrors, setFormErrors] = useState({
//     firstname: "",
//     username: "",
//     lastname: "",
//     email: "",
//     number: "",
//     DateOfBirth: "",
//   });
//   const fileInputRef1 = useRef<HTMLInputElement | null>(null);
//   const [userImage, setUserImage] = useState<File | null>(null);
//   const handleBackClick = () => {
//     router.back();
//   };
//   const handleInputChange = (key: string, value: string, limit?: number) => {
//     setUserNameTouched(true);
//     setFormData((prevData) => ({ ...prevData, [key]: value }));
//     let errorMessage = "";

//     if (key === "username") {
//       errorMessage = validateRequiredField(value);
//     }
//     if (key === "firstname") {
//       errorMessage =
//         validateRequiredField(value) || validateCharactersAllowed(value);
//     }
//     if (key === "lastname") {
//       errorMessage =
//         validateRequiredField(value) || validateCharactersAllowed(value);
//     }
//     if (key === "email") {
//       errorMessage = validateRequiredField(value) || validateEmail(value);
//     }
//     if (key === "number") {
//       errorMessage =
//         validateCharactersLimit(value, limit || 10) ||
//         validateRequiredField(value) ||
//         validateOnlyNumbers(value);
//     }
//     if (key === "DateOfBirth") {
//       errorMessage = validateRequiredField(value) || validateBirthDate(value);
//     }
//     setFormErrors({ ...formErrors, [key]: errorMessage });
//   };
//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (formData) {
//     }
//   };
//   const handleImageChange = (
//     e: ChangeEvent<HTMLInputElement>,
//     type: string
//   ) => {
//     const file = e.target.files && e.target.files[0];
//     if (file) {
//       setUserImage(file);
//     }
//   };
//   const handleAttachButtonClick = (type: string) => {
//     const fileInputRef = fileInputRef1;
//     if (fileInputRef?.current) {
//       fileInputRef.current.click();
//     }
//   };
//   return (
//     <>
//       <Header title={accountProfile} />
//       <input
//         type="file"
//         accept="image/*"
//         onChange={(e) => handleImageChange(e, "sellerImage")}
//         ref={fileInputRef1}
//         style={{ display: "none" }}
//       />
//       <Avatar
//         className={`${styles.avatar}`}
//         src={userImage ? URL.createObjectURL(userImage) : "/broken-image.jpg"}
//         onClick={() => handleAttachButtonClick("userImage")}
//       >
//         <CameraAltIcon />
//       </Avatar>
//       <form onSubmit={handleSubmit} className="mt-4 w-full ">
//         <FormControl className="w-full">
//           <Inputs
//             label="User Name*"
//             placeholder="User Name"
//             className={`${styles.field} w-full`}
//             onChange={(e) => handleInputChange("username", e.target.value)}
//             variant="outlined"
//           />
//           {userNameTouched && formErrors.username && (
//             <p className="msRedColor">{formErrors.username}</p>
//           )}
//           <br />
//           <Inputs
//             label="First Name*"
//             placeholder="First Name"
//             className={styles.field}
//             onChange={(e) => handleInputChange("firstname", e.target.value)}
//             variant="outlined"
//           />
//           {userNameTouched && formErrors.firstname && (
//             <p className="msRedColor">{formErrors.firstname}</p>
//           )}
//           <br />
//           <Inputs
//             label="Last Name*"
//             placeholder="Last Name"
//             className={styles.field}
//             onChange={(e) => handleInputChange("lastname", e.target.value)}
//             variant="outlined"
//           />
//           {userNameTouched && formErrors.lastname && (
//             <p className="msRedColor">{formErrors.lastname}</p>
//           )}
//           <br />
//           <Inputs
//             label="Email*"
//             placeholder="Email"
//             onChange={(e) => handleInputChange("email", e.target.value)}
//             type="email"
//           />
//           {userNameTouched && formErrors.email && (
//             <p className="msRedColor">{formErrors.email}</p>
//           )}
//           <br />
//           <Inputs
//             label="Phone Number*"
//             placeholder="Phone Number"
//             onChange={(e) => handleInputChange("number", e.target.value, 10)}
//             type="number"
//           />
//           {userNameTouched && formErrors.number && (
//             <p className="msRedColor">{formErrors.number}</p>
//           )}
//           <br />
//           <Inputs
//             placeholder="Birth Date"
//             label="Date Of Birth YYYY-MM-DD"
//             onChange={(e) => handleInputChange("DateOfBirth", e.target.value)}
//           />
//           {userNameTouched && formErrors.DateOfBirth && (
//             <p className="msRedColor">{formErrors.DateOfBirth}</p>
//           )}
//           <div>
//             <FormLabel
//               id="demo-controlled-radio-buttons-group"
//               className="m-2 "
//             >
//               Gender :
//             </FormLabel>
//             <RadioGroup
//               aria-labelledby="demo-controlled-radio-buttons-group"
//               name="controlled-radio-buttons-group"
//               className="contents"
//               // value={value}
//               onChange={(e) => handleInputChange("gender", e.target.value)}
//             >
//               <FormControlLabel
//                 value="female"
//                 control={<Radio />}
//                 label="Female"
//               />
//               <FormControlLabel value="male" control={<Radio />} label="Male" />
//             </RadioGroup>
//           </div>
//         </FormControl>
//         <MSButton
//           className={`${styles.subButton} w-full mt-5 rounded-full`}
//           text="Save"
//           color="msSecondaryBgColor"
//           disabled={
//             Object.values(formData).some((value) => value.trim() === "") ||
//             !!Object.values(formErrors).find((error) => error)
//           }
//           type="submit"
//         />
//       </form>
//       <br />
//       <br />
//     </>
//   );
// }


import { genPageMetadata } from '@/app/seo'
import UserProfile from '@/components/Pages/myaccount/profile/page'
import { Metadata } from 'next'
import React from 'react'

const pageTitle = "User Profile"

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})
function page() {
  return (
    <div>
      <UserProfile />
    </div>
  )
}

export default page