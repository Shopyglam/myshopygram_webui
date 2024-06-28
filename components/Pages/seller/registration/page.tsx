"use client";
import React, { ChangeEvent, useEffect, useRef } from "react";
import Avatar from "@mui/material/Avatar";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import styles from "./style.module.css";
import Header from "../../../Shared/subheader/page";
import Inputs from "../../../Shared/input/page";
import { KYC } from "../../../../core/routes";
import {
  validateCharactersAllowed,
  validateRequiredField,
} from "../../../../helpers/formValidation";
import { useState } from "react";
import { FormControl, Grid } from "@mui/material";
import { MSButton } from "../../../Shared/button/page";
import Textareas from "../../../Shared/textarea/page";
import { useRouter } from "next/navigation";
import { sellerRegister } from "../../../../core/constant";
// import Steppers from "@/components/Shared/stepper/page";
import client from "@/appolloClient";
import { useMutation, useQuery } from "@apollo/client";
import { Seller_Reg_MUTATION } from "@/graphql/mutations/sellerInfo";
import { sellerReg } from "@/services/sellerRegister";
import { User_Address_MUTATION } from "@/graphql/mutations/address";
import { Get_Address_Pincode, Get_All_State } from "@/graphql/queries/address";
import { File_Upload_MUTATION } from "@/graphql/mutations/fileUpload";
// import { fileUpload } from "@/services/fileUpload";
import { useIsMobile } from "../../../../core/constant";
import { fileUpload } from "@/services/fileUpload";

export default function SellerRegistration() {
  const isMobile: any = useIsMobile();
  const [sellerRegMutation] = useMutation(Seller_Reg_MUTATION, {
    client,
  });

  const [userNameTouched, setUserNameTouched] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    shopname: "",
    Area: "",
    Pincode: 0,
    message: "",
    Road: "",
    city: "",
    Address: "",
    state: "",
    id: "",
  });

  const [formErrors, setFormErrors] = useState({
    shopname: "",
    username: "",
    Area: "",
    Pincode: "",
    message: "",
    Address: "",
    Road: "",
    city: "",
    state: "",
  });
  const fileInputRef1 = useRef<HTMLInputElement | null>(null);
  const [sellerImage, setSellerImage] = useState<File | null>(null);
  const handleInputChange = (key: string, value: any) => {
    setUserNameTouched(true);
    setFormData((prevData) => ({ ...prevData, [key]: value }));
    let errorMessage = "";

    if (key === "username") {
      errorMessage =
        validateRequiredField(value) || validateCharactersAllowed(value);
    }
    if (key === "shopname") {
      errorMessage =
        validateRequiredField(value) || validateCharactersAllowed(value);
    }
    if (key === "Address") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "Road") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "Area") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "Pincode") {
      errorMessage = validateRequiredField(value);
      if (pincodeData) {
        setFormData((prevData) => ({
          ...prevData,
          state: matchedValues[0]?.name,
          city: pincodeData?.findPostalPincode[0]?.Region,
        }));
      }
    }
    if (key === "state") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "city") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "message") {
      errorMessage = validateRequiredField(value);
    }
    setFormErrors({ ...formErrors, [key]: errorMessage });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
    }
  };
  const handleImageChange = async (
    e: ChangeEvent<HTMLInputElement>,
    type: string
  ) => {
    const file: any = e.target.files && e.target.files[0];
    // let formData = new FormData();
    // formData.append('file', file);
    // console.log(formData);

    const sendFile = await fileUpload(file, 1, FileUoloadMutation);

    if (file) {
      setSellerImage(file);
    }
  };
  const handleAttachButtonClick = (type: string) => {
    const fileInputRef = fileInputRef1;
    if (fileInputRef?.current) {
      fileInputRef.current.click();
    }
  };
  let router = useRouter();

  /// apis
  const pincode = 400068;
  const {
    loading: allStatesLoading,
    error: allStatesError,
    data: allStatesData,
  } = useQuery(Get_All_State);

  //get data base on pincode
  const {
    loading: pincodeLoading,
    error: pincodeError,
    data: pincodeData,
  } = useQuery(Get_Address_Pincode, {
    variables: { pincode },
  });

  // call address post api
  const [UserAddressMutation] = useMutation(User_Address_MUTATION, {
    client,
  });
  ///get state id
  let matchedValues: any = allStatesData?.states?.filter(
    (item2: { name: any; State: any }) =>
      pincodeData?.findPostalPincode?.some(
        (item1: { State: any }) => item1.State === item2.name
      )
  );

  //call fileUpload api
  const [FileUoloadMutation] = useMutation(File_Upload_MUTATION, {
    client,
  });

  if (matchedValues && matchedValues.length > 0) {
    console.log(matchedValues[0]);
    formData.id = matchedValues[0]?.id;
    // setFormData({
    //   state:matchedValues[0]?.name,
    // });
  }

  async function submitForm() {
    const regResponsive = await sellerReg(formData, sellerRegMutation);
    if (regResponsive?.data?.saveBasicInfo?.message) {
      router.push(KYC);
    }
  }
  //set seller info
  useEffect(() => {
    const sellerInfo = localStorage.getItem("sellerInfo");
    if (sellerInfo) {
      const parsedSellerInfo = JSON.parse(sellerInfo);
      console.log(parsedSellerInfo);
      setFormData({
        ...formData,
        username: parsedSellerInfo?.basicInfo.userName,
        shopname: parsedSellerInfo?.basicInfo.shopName,
        Area: parsedSellerInfo?.basicInfo.area,
        Pincode: parsedSellerInfo?.basicInfo.pincode,
        message: parsedSellerInfo?.basicInfo.shopDescription,
        Road: parsedSellerInfo?.basicInfo.road,
        city: parsedSellerInfo?.basicInfo.city,
        Address: parsedSellerInfo?.basicInfo.city,
        // state: matchedValues[0]?.name,
        id: parsedSellerInfo?.basicInfo.stateId,
      });
    }
  }, []);

  return (
    <>
      <Header title={sellerRegister} />

      {!isMobile ? (
        <div>
          <div className="flex h-screen mt-5">
            <img
              alt="Shopping illustration"
              className="w-1/3"
              // height="300"
              src="https://cdn.myshopyglam.com/asset/0_17095477278121_shopygram_image.webp"
              style={{
                // width:'100%',
                height: "100%",
                // aspectRatio: "400/300",
                // objectFit: "cover",
              }}
            />
            <div>
              <div className="my-8">{/* <Steppers /> */}</div>
              <div
                className="px-2 ml-3"
                style={{ boxShadow: "0px 4px 15px 0px #00000040" }}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, "sellerImage")}
                  ref={fileInputRef1}
                  style={{ display: "none" }}
                />

                <form onSubmit={handleSubmit} className="p-4 w-full ">
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <div className="flex items-center justify-between">
                        <Avatar
                          className={`${styles.avatar} mt-5`}
                          src={
                            sellerImage
                              ? URL.createObjectURL(sellerImage)
                              : "/broken-image.jpg"
                          }
                          onClick={() => handleAttachButtonClick("sellerImage")}
                        >
                          <CameraAltIcon />
                        </Avatar>
                        <div>
                          <MSButton
                            onClick={() =>
                              handleAttachButtonClick("sellerImage")
                            }
                            text="add picture"
                            className="mt-5 rounded-full bgSoftPeach textPurple"
                          />
                        </div>
                      </div>
                      <Inputs
                        label="Road*"
                        value={formData.Road}
                        onChange={(e) =>
                          handleInputChange("Road", e.target.value)
                        }
                        className="w-full mt-9"
                      />
                      {userNameTouched && formErrors.Road && (
                        <p className="msRedColor">{formErrors.Road}</p>
                      )}
                      <br />
                      <Inputs
                        label="Area*"
                        value={formData.Area}
                        className="w-full mt-10"
                        onChange={(e) =>
                          handleInputChange("Area", e.target.value)
                        }
                      />
                      {userNameTouched && formErrors.Area && (
                        <p className="msRedColor">{formErrors.Area}</p>
                      )}
                      <Textareas
                        rows={5}
                        label="shop description*"
                        className={`w-full rounded-full mt-5`}
                        value={formData.message}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                          handleInputChange("message", e.target.value)
                        }
                      />
                      {userNameTouched && formErrors.message && (
                        <p className="msRedColor">{formErrors.message}</p>
                      )}

                      <Inputs
                        label="Address*"
                        className={`w-full !mt-10`}
                        value={formData.Address}
                        onChange={(e) =>
                          handleInputChange("Address", e.target.value)
                        }
                      />
                      {userNameTouched && formErrors.Address && (
                        <p className="msRedColor">{formErrors.Address}</p>
                      )}

                      {/* <Inputs
                    label="User Name*"
                    value={formData.username}
                    className={`${styles.field} w-full !mt-10`}
                    onChange={(e) =>
                      handleInputChange("username", e.target.value)
                    }
                    variant="outlined"
                  />

                  {userNameTouched && formErrors.username && (
                    <p className="msRedColor">{formErrors.username}</p>
                  )}
                  <br />
                  <Inputs
                    label="Shop name*"
                    value={formData.shopname}
                    className={`${styles.field} !mt-10`}
                    onChange={(e) =>
                      handleInputChange("shopname", e.target.value)
                    }
                    variant="outlined"
                  />
                  {userNameTouched && formErrors.shopname && (
                    <p className="msRedColor">{formErrors.shopname}</p>
                  )} */}
                    </Grid>

                    <Grid item xs={6} className="w-full">
                      <Inputs
                        label="User Name*"
                        value={formData.username}
                        className={`${styles.field} w-full !mt-10`}
                        onChange={(e) =>
                          handleInputChange("username", e.target.value)
                        }
                        variant="outlined"
                      />

                      {userNameTouched && formErrors.username && (
                        <p className="msRedColor">{formErrors.username}</p>
                      )}
                      <br />
                      <Inputs
                        label="Shop name*"
                        value={formData.shopname}
                        className={`${styles.field} !mt-10`}
                        onChange={(e) =>
                          handleInputChange("shopname", e.target.value)
                        }
                        variant="outlined"
                      />
                      {userNameTouched && formErrors.shopname && (
                        <p className="msRedColor">{formErrors.shopname}</p>
                      )}
                      {/* <Inputs
                    label="Road*"
                    value={formData.Road}
                    onChange={(e) => handleInputChange("Road", e.target.value)}
                    className="w-full mt-9"
                  />
                  {userNameTouched && formErrors.Road && (
                    <p className="msRedColor">{formErrors.Road}</p>
                  )}
                  <br />
                  <Inputs
                    label="Area*"
                    value={formData.Area}
                    className="w-full mt-10"
                    onChange={(e) => handleInputChange("Area", e.target.value)}
                  />
                  {userNameTouched && formErrors.Area && (
                    <p className="msRedColor">{formErrors.Area}</p>
                  )} */}
                      <Inputs
                        label="Pincode"
                        value={formData.Pincode}
                        className="w-full mt-10"
                        type="number"
                        onChange={(e) =>
                          handleInputChange("Pincode", e.target.value)
                        }
                      />
                      {userNameTouched && formErrors.Pincode && (
                        <p className="msRedColor">{formErrors.Pincode}</p>
                      )}
                      <Inputs
                        label="City*"
                        className="w-full mt-10"
                        value={formData.city}
                        onChange={(e) =>
                          handleInputChange("city", e.target.value)
                        }
                        required
                      />
                      {userNameTouched && formErrors.city && (
                        <p className="msRedColor">{formErrors.city}</p>
                      )}
                      <Inputs
                        label="State*"
                        className="w-full mt-10"
                        value={formData.state}
                        onChange={(e) =>
                          handleInputChange("state", e.target.value)
                        }
                      />
                      {userNameTouched && formErrors.state && (
                        <p className="msRedColor">{formErrors.state}</p>
                      )}
                      <MSButton
                        className={`${styles.subButton} w-full mt-12 rounded-full`}
                        text="Next"
                        color="bgRedMaroon"
                        // disabled={
                        //   Object.values(formData).some(
                        //     (value:any) => value.trim() === ""
                        //   ) || !!Object.values(formErrors).find((error) => error)
                        // }
                        onClick={submitForm}
                        type="submit"
                      />
                    </Grid>
                  </Grid>
                </form>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="px-2">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleImageChange(e, "sellerImage")}
            ref={fileInputRef1}
            style={{ display: "none" }}
          />
          <Avatar
            style={{ margin: "10px auto" }}
            className={`${styles.avatar}`}
            src={
              sellerImage
                ? URL.createObjectURL(sellerImage)
                : "/broken-image.jpg"
            }
            onClick={() => handleAttachButtonClick("sellerImage")}
          >
            <CameraAltIcon />
          </Avatar>
          <form onSubmit={handleSubmit} className="mt-4 w-full ">
            <FormControl className="w-full">
              <Inputs
                label="User Name*"
                value={formData.username}
                className={`${styles.field} w-full`}
                onChange={(e) => handleInputChange("username", e.target.value)}
                variant="outlined"
              />

              {userNameTouched && formErrors.username && (
                <p className="msRedColor">{formErrors.username}</p>
              )}
              <br />
              <Inputs
                label="Shop name*"
                value={formData.shopname}
                className={styles.field}
                onChange={(e) => handleInputChange("shopname", e.target.value)}
                variant="outlined"
              />
              {userNameTouched && formErrors.shopname && (
                <p className="msRedColor">{formErrors.shopname}</p>
              )}
              <br />
              <Textareas
                rows={3}
                label="shop description*"
                value={formData.message}
                className={`w-full rounded-full`}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  handleInputChange("message", e.target.value)
                }
              />
              {userNameTouched && formErrors.message && (
                <p className="msRedColor">{formErrors.message}</p>
              )}
              <br />
              <Inputs
                label="Address*"
                value={formData.Address}
                onChange={(e) => handleInputChange("Address", e.target.value)}
              />
              {userNameTouched && formErrors.Address && (
                <p className="msRedColor">{formErrors.Address}</p>
              )}
              <br />

              <Inputs
                label="Road*"
                value={formData.Road}
                onChange={(e) => handleInputChange("Road", e.target.value)}
              />
              {userNameTouched && formErrors.Road && (
                <p className="msRedColor">{formErrors.Road}</p>
              )}
              <br />
              <Inputs
                label="Area*"
                value={formData.Area}
                onChange={(e) => handleInputChange("Area", e.target.value)}
              />
              {userNameTouched && formErrors.Area && (
                <p className="msRedColor">{formErrors.Area}</p>
              )}
              <br />
              <Inputs
                label="Pincode"
                value={formData.Pincode}
                onChange={(e) => handleInputChange("Pincode", e.target.value)}
              />
              {userNameTouched && formErrors.Pincode && (
                <p className="msRedColor">{formErrors.Pincode}</p>
              )}
              <br />
              <Inputs
                label="City*"
                value={formData.city}
                onChange={(e) => handleInputChange("city", e.target.value)}
                required
              />
              {userNameTouched && formErrors.city && (
                <p className="msRedColor">{formErrors.city}</p>
              )}
              <br />
              <Inputs
                label="State*"
                value={formData.state}
                onChange={(e) => handleInputChange("state", e.target.value)}
              />
              {userNameTouched && formErrors.state && (
                <p className="msRedColor">{formErrors.state}</p>
              )}
              <br />
            </FormControl>
            <MSButton
              className={`${styles.subButton} w-full mt-5 rounded-full`}
              text="Next"
              color="msSecondaryBgColor"
              // disabled={
              //   Object.values(formData).some((value:any) => value.trim() === "") ||
              //   !!Object.values(formErrors).find((error) => error)
              // }
              onClick={submitForm}
              type="submit"
            />
          </form>
          <br />
          <br />
        </div>
      )}
    </>
  );
}
