"use client";
import { useState } from "react";
import { MSButton } from "@/components/Shared/button/page";
import Inputs from "@/components/Shared/input/page";
import IconButtons from "@/components/Shared/icon-button/page";

export default function UploadPost() {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [showUploadButton, setShowUploadButton] = useState(true);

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
                <div key={index} className="border-dashed border-2 border-gray-300 rounded-lg  flex justify-center items-center">
                  <img src={imageUrl} alt={`uploaded_${index}`} />
                </div>
              ))}
              {uploadedImages.length % 2 !== 0 && (
                <div className="border-dashed border-2 border-gray-300 rounded-lg "></div>
              )}
            </div>
          </div>
        </div>
        <div>
          <h2 className="font-medium mb-4">Post description</h2>
          <div className="flex flex-col space-y-4">
            <span className="text-gray-500 ml-2">Caption</span>
            <Inputs placeholder="Caption" />
            <span className="text-gray-500 ml-2">Tags</span>
            <Inputs placeholder="Tags" />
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
