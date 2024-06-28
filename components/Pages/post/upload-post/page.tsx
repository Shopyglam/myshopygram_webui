"use client";
import { useEffect, useRef, useState } from "react";
import { MSButton } from "@/components/Shared/button/page";
import Inputs from "@/components/Shared/input/page";
import {
  validateRequiredField,
  validateCharactersLimit,
} from "../../../../helpers/formValidation";
import SubHeader from "@/components/Shared/subheader/page";
import { addPost } from "@/core/constant";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import style from "./style.module.css";
import Textareas from "@/components/Shared/textarea/page";
import DashboardSideBar from "@/components/Shared/dashboards/page";
import { sellerDashboardPage } from "@/core/navigationConstants";
import { useMutation } from "@apollo/client";
import { Create_Post_MUTATION } from "@/graphql/mutations/post";
import client from '@/appolloClient';
import { CreatePost } from "@/services/createPost";
import { ProductModalCard } from "@/components/Shared/product-modal/page";
import { getAuthToken } from "@/services/auth";
import { BottomDrawer } from "@/components/Shared/drawer/page";
import { ADD_PRODUCT } from "@/core/routes";
// import Link from "next/link";


export const settingPage = [
  { id: '1', name: 'Shirts',path: ''},
  { id: '2', name: 'T-Shirts',path: ''},
  { id: '3', name: 'Jeans',path: ''},
  { id: '4', name: 'Kurti',path: ''},
  { id: '5', name: 'Shoes' ,path: ''},
];
export default function UploadPost() {
  let Token = getAuthToken ();
  const [createPostMutation] = useMutation(Create_Post_MUTATION, {
    client,
  });
  const [uploadedImages, setUploadedImages] = useState<any[]>([]);
  const [showUploadButton, setShowUploadButton] = useState(true);
  const [tagInput, setTagInput] = useState("");
  const [enteredTags, setEnteredTags] = useState<string[]>([]);
  const tagInputRef = useRef<HTMLInputElement>(null); // Create a ref for the tag input field
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mediaType, setMediaType] = useState<number>(1);
  const handleRemoveImage = (indexToRemove: number) => {
    const updatedImages = [...uploadedImages];
    updatedImages.splice(indexToRemove, 1); // Remove the image at the specified index
    console.log(updatedImages);

    setUploadedImages(updatedImages);
    if (updatedImages.length < 6) {
      setShowUploadButton(true); // Show the upload button if the number of images becomes less than 5
    }
  };
  const post = () => {
    const postData = {
      images: uploadedImages,
      caption: formData.caption,
      tags: enteredTags,
      groupId: "",
      categoriesId: "",
      thirdcategoriesId: "",
      price: formData.price,
      linkUrl:formData.linkUrl,
      linkCategory:formData.linkCategory,
    };
    console.log(postData);
    // create post api call
    let createPost = CreatePost(postData, Token, createPostMutation);
    console.log("Post Data:", postData);
    console.log(mediaType);
  };

  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = event.target.files;
    if (files) {
      let newMediaType: number = mediaType;
      const urls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        if (i >= 5) {
          alert("You can upload a maximum of 5 images.");
          break;
        }
        const file = files[i];
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target && e.target.result) {
            const fileExtension = file.name.split(".").pop()?.toLowerCase();
            if (
              fileExtension === "mp4" ||
              fileExtension === "mov" ||
              fileExtension === "avi"
            ) {
              newMediaType = 2; // If file extension indicates it's a video, set newMediaType to 2
            }
            const imageUrl = e.target.result.toString();
            const imageObject = {
              media: imageUrl,
              mediaType: newMediaType,
            };
            if (uploadedImages.includes(imageUrl)) {
              window.alert("You've already uploaded this image.");
            } else {
              urls.push(imageUrl);
              if (urls.length === Math.min(5, files.length)) {
                const newImages = [...uploadedImages, imageObject];
                setUploadedImages(newImages.slice(0, 5));
                if (newImages.length >= 5) {
                  setShowUploadButton(false);
                }
              }
            }
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };
  const handleTagInputChange = (value: string) => {
    setTagInput(value);
  };

  const handleAddTag = () => {
    if (tagInput.trim() !== "") {
      setEnteredTags([...enteredTags, tagInput.trim()]);
      setTagInput("");
    }
  };

  useEffect(() => {
    if (tagInputRef.current) {
      tagInputRef.current.value = "";
    }
  }, [enteredTags]);

  useEffect(() => {}, [enteredTags]);

  const handleRemoveTag = (indexToRemove: number) => {
    setEnteredTags(enteredTags.filter((_, index) => index !== indexToRemove));
  };

  const [reasonTouched, setReasonTouched] = useState(false);
  const [formData, setFormData] = useState({
    caption: "",
    tagInput: "",
    price: "",
    linkUrl:"",
    linkCategory:"",

  });
  const [formErrors, setFormErrors] = useState({
    caption: "",
    tagInput: "",
  });

  const handleInputChange = (key: string, value: any, limit?: number) => {
    setReasonTouched(true);
    setFormData((prevData) => ({ ...prevData, [key]: value }));
    let errorMessage = "";

    if (key === "caption") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "tagInput") {
      errorMessage = validateRequiredField(value);
      errorMessage = validateCharactersLimit(value, limit || 20);
    }
    setFormErrors((prevErrors) => ({ ...prevErrors, [key]: errorMessage }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.caption && !formErrors.tagInput) {
    }
  };
  const handleAddNewImage = () => {
    if (uploadedImages.length >= 5) {
      alert("You can upload a maximum of 5 images.");
    } else {
      if (fileInputRef.current) {
        fileInputRef.current.click();
      }
    }
  };

  // add link button function
  const [showLinkInputs, setShowLinkInputs] = useState(false);

  const toggleLinkInputs = () => {
    setShowLinkInputs(!showLinkInputs);
  };

  const resetLinkInputs = () => {
    setShowLinkInputs(false);
  };
  ///

  // modal open


  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    console.log('jj');
    
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };



//isDrawerOpen
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleButtonClick = () => {
    setIsDrawerOpen(true);
  };

  const handleButtonClickToRedirect = () => {
      window.location.href = ADD_PRODUCT; // Replace with the actual path you want to navigate to
  };

  return (
    <div className="grid gap-6">
      <SubHeader title={addPost} />
      <div className="flex flex-col md:flex-row ">
        <nav className="mr-4">
          <DashboardSideBar tabsAndPathData={sellerDashboardPage} />
        </nav>
        <div className={`border rounded-lg pb-10 w-full ${style.postWrap}`}>
          <div className="m-auto w-3/4 my-8 border-2 rounded-lg border-gray-300 ">
            <h1 className="text-xl font-semibold m-6">Image or Video</h1>
            {/* <div className="grid lg:grid-cols-2 gap-4">
            <div className="border-dashed border w-16 h-24 border-gray-600 rounded-lg flex justify-center items-center">
              <label htmlFor="imageUpload" className="items-center text-center cursor-pointer">
                <CameraAltIcon className="text-gray-500" />
                <p className="text-gray-500 ml-2 fs-11">Upload Image</p>
                {showUploadButton && (
                  <input
                    ref={fileInputRef}
                    id="imageUpload"
                    type="file"
                    accept="image/*"
                    multiple
                    style={{ display: "none" }}
                    onChange={handleImageUpload}
                  />
                )}
              </label>
            </div>
            <div className="grid grid-cols-5 gap-4">
              {uploadedImages.map((imageUrl, index) => (
                <div key={index} className="relative">
                  <span className="absolute top-0 right-0 cursor-pointer textDarkRed" onClick={() => handleRemoveImage(index)}>
                    &#x2716;
                  </span>
                  <img src={imageUrl.media} alt={`uploaded_${index}`} className="h-full w-full object-cover border rounded-lg border-gray-500" />
                </div>
              ))}
            </div>
            <div className="my-6">
              <MSButton
                className="bgPurple mt-2 w-3/6 p-0 h-10"
                text="Add New image"
                onClick={handleAddNewImage}
              />
            </div>
          </div> */}                                                                     
            <div className="flex flex-col space-y-4 p-4 w-full">
              {/* <div className="font-bold">Image or Video</div> */}
              <div className="flex flex-wrap gap-4 my-5">
                <div className="flex flex-col items-center justify-center w-24 h-28 border-dashed border-2 border-gray-300 rounded-md hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800">
                  <label
                    htmlFor="imageUpload"
                    className="items-center text-center cursor-pointer"
                  >
                    <CameraAltIcon className="text-gray-500" />
                    <span className="text-xs text-gray-400 mt-2">
                      Upload image
                    </span>
                    {showUploadButton && (
                      <input
                        ref={fileInputRef}
                        id="imageUpload"
                        type="file"
                        accept="image/*,video/*"
                        multiple
                        style={{ display: "none" }}
                        onChange={handleImageUpload}
                      />
                    )}
                  </label>
                </div>
                {uploadedImages.map((imageUrl, index) => (
                  <div
                    key={index}
                    className="relative ring-1 ring-gray-300 rounded-md overflow-hidden w-24 h-28 dark:ring-gray-600"
                  >
                    <span
                      className="absolute top-0 right-0 cursor-pointer textDarkRed"
                      onClick={() => handleRemoveImage(index)}
                    >
                      &#x2716;
                    </span>
                    {imageUrl.mediaType == 1 ? (
                      <img
                        src={imageUrl.media}
                        alt={`uploaded_${index}`}
                        className="h-full w-full object-cover border rounded-lg border-gray-500"
                      />
                    ) : (
                      <video
                        controls
                        className="h-full w-full border rounded-lg border-gray-500"
                      >
                        <source src={imageUrl.media} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    )}
                  </div>
                ))}
              </div>
              <div className="my-20">
                <MSButton
                  className="bgPurple mt-2 w-3/6 p-0 h-10"
                  text="Add New image"
                  onClick={handleAddNewImage}
                />
              </div>
              {/* <Button className="bg-[#bd1e59] w-full sm:w-auto">Add New image</Button> */}
            </div>
          </div>
          <div className={`w-3/4 m-auto ${style.dataWidth}`}>
            <div className="flex flex-col space-y-4">
              <Textareas
                rows={3}
                label="Caption"
                placeholder="Caption Type here..."
                value={formData.caption}
                onChange={(e) => handleInputChange("caption", e.target.value)}
                className="mb-10"
              />
              {reasonTouched && formErrors.caption && (
                <p className="msRedColor">{formErrors.caption}</p>
              )}

              <div className="flex">
                <Inputs
                  label="Tag"
                  placeholder="Add Tags..."
                  value={formData.tagInput}
                  required
                  onChange={(e) => {
                    const value = e.target.value;
                    handleTagInputChange(value);
                    handleInputChange("tagInput", value, 20);
                  }}
                  className="w-full"
                />

                {tagInput.trim() !== "" && !formErrors.tagInput && (
                  <MSButton
                    className="rounded-full ml-2 m-auto"
                    color="bgRedMaroon"
                    text="Add"
                    onClick={handleAddTag}
                  />
                )}
              </div>
              {reasonTouched && formErrors.tagInput && (
                <p className="msRedColor">{formErrors.tagInput}</p>
              )}
              <div className="flex flex-wrap mt-2">
                {enteredTags.map((tag, index) => (
                  <span
                    key={index}
                    className="msWhiteColor bgPurple px-2 py-1 rounded-full mr-2 mb-2 cursor-pointer"
                    onClick={() => handleRemoveTag(index)}
                  >
                    {tag} &#x2716;
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-10 mb-7 grid lg:grid-cols-2 gap-4">
              {showLinkInputs ? (
                <>
                  {/* Render your link input fields here */}
                  <Inputs label="Link URL" placeholder="Enter Link URL" 
                  value={formData.linkUrl}
                  onChange={(e) => handleInputChange("linkUrl", e.target.value)}
                  />
                  <Inputs label="Price" placeholder="Enter Price" 
                   value={formData.price}
                   onChange={(e) => handleInputChange("price", e.target.value)}
                   />
                  <Inputs label="Link Category" placeholder="Enter Category" 
                   value={formData.linkCategory}
                   onChange={(e) => handleInputChange("linkCategory", e.target.value)}
                   />
                  <MSButton
                    className="bgSoftPeach rounded-full w-full mt-2 textPurple font-semibold"
                    text="Reset Link"
                    onClick={resetLinkInputs}
                  />
                </>
              ) : (
                <div>
                  <MSButton
                    className="bgSoftPeach rounded-full w-full mt-2 textPurple font-semibold"
                    text="Add Link"
                    onClick={toggleLinkInputs}
                  />
                </div>
              )}
              <MSButton
                className="bgSoftPeach rounded-full w-full mt-2 textPurple font-semibold "
                text="Link Product"
                disabled={!!formErrors.caption || !!formErrors.tagInput}
                onClick={handleOpenModal}
              />
              {/* <div> */}
                {isModalOpen && (
                  <ProductModalCard isOpen={isModalOpen} 
                  onClose={handleCloseModal} 
                  // onSelectedOptions={handleSelectedOptions} 
                 />
                )}

              {/* </div> */}
                {/* <ProductModalCard isOpen={isModalOpen} onClose={handleCloseModal}/> */}
              {/* <MSButton
                className="bgSoftPeach rounded-full w-full mt-2 textPurple font-semibold"
                text="Link Group"
                disabled={!!formErrors.caption || !!formErrors.tagInput}
                onClick={handleButtonClick}
              /> */}
              <BottomDrawer tabsAndPathData={settingPage} buttonName ="Link Group" groupButton = {true}/>
              <MSButton
                className="bgSoftPeach rounded-full w-full mt-2 textPurple font-semibold"
                text="Add & Link New product"
                disabled={!!formErrors.caption || !!formErrors.tagInput}
                onClick={handleButtonClickToRedirect}
              />
            </div>
            <div>
              <MSButton
                className="msSecondaryBgColor bgPurple mt-2 w-3/6 p-0 h-10"
                text="Post"
                color="bgRedMaroon"
                onClick={post}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
