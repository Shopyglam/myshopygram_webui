"use client";
import { useEffect, useRef, useState } from "react";
import { MSButton } from "@/components/Shared/button/page";
import Inputs from "@/components/Shared/input/page";
import IconButtons from "@/components/Shared/icon-button/page";
import { validateRequiredField, validateEmail, validateNumberLimit, validateOnlyNumbers, validateCharactersLimit } from '../../../../helpers/formValidation';

export default function UploadPost() {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [showUploadButton, setShowUploadButton] = useState(true);
  const [tagInput, setTagInput] = useState("");
  const [enteredTags, setEnteredTags] = useState<string[]>([]);
  const tagInputRef = useRef<HTMLInputElement>(null); // Create a ref for the tag input field

  const handleRemoveImage = (indexToRemove: number) => {
    const updatedImages = [...uploadedImages];
    updatedImages.splice(indexToRemove, 1); // Remove the image at the specified index
    setUploadedImages(updatedImages);
    if (updatedImages.length < 6) {
      setShowUploadButton(true); // Show the upload button if the number of images becomes less than 6
    }
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const urls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target && e.target.result) {
            const imageUrl = e.target.result.toString();
            if (uploadedImages.includes(imageUrl)) {
              window.alert("You've already uploaded this image.");
            } else {
              urls.push(imageUrl);
              if (urls.length === files.length) {
                const newImages = [...uploadedImages, ...urls];
                setUploadedImages(newImages);
                if (newImages.length >= 6) {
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

  useEffect(() => {
    console.log('TAGS', enteredTags);
  }, [enteredTags]);

  const handleRemoveTag = (indexToRemove: number) => {
    setEnteredTags(enteredTags.filter((_, index) => index !== indexToRemove));
  };

  const [reasonTouched, setReasonTouched] = useState(false);
  const [formData, setFormData] = useState({
    caption: "",
    tagInput: "",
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
      console.log(formData);
    }
  }
  return (
    <div className="my-8 p-6 border rounded-lg">
      <h1 className="text-xl font-semibold mb-6">Manage Product</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h2 className="font-medium mb-4">Post Images</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex justify-center items-center">
              <label htmlFor="imageUpload" className="flex items-center cursor-pointer">
                <IconButtons className="h-12 w-12 text-gray-500" />
                <span className="text-gray-500 ml-2">Select From Desktop</span>
                {showUploadButton && (
                  <input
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
            <div className="grid grid-cols-2 gap-4">
              {uploadedImages.map((imageUrl, index) => (
                <div key={index} className="border-dashed border-2 border-gray-300 rounded-lg relative">
                  <span className="absolute top-0 right-0 cursor-pointer textDarkRed" onClick={() => handleRemoveImage(index)}>
                    &#x2716;
                  </span>
                  <img src={imageUrl} alt={`uploaded_${index}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <h2 className="font-medium mb-4">Post description</h2>
          <div className="flex flex-col space-y-4">
            <Inputs
              label="Caption"
              placeholder="Caption"
              value={formData.caption}
              required
              onChange={(e) => handleInputChange("caption", e.target.value)}
            />
            {reasonTouched && formErrors.caption && (
              <p className="msRedColor">{formErrors.caption}</p>
            )}

            <div className="flex">
              <Inputs
                label="Tags"
                placeholder="Tags"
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
                  className="bgPurple rounded-full mt-2 ml-2"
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
          <div className="mt-5 flex justify-between flex-wrap">
            <MSButton
              className="msSecondaryBgColor rounded-full w-full mt-2"
              text="Add Link"
            />
            <MSButton
              className="msSecondaryBgColor rounded-full w-full mt-2"
              text="Link Product"
            />
            <MSButton
              className="msSecondaryBgColor rounded-full w-full mt-2"
              text="Link Group"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
