"use client";
import { MSButton } from "@/components/Shared/button/page";
import Inputs from "@/components/Shared/input/page";
import Textareas from "@/components/Shared/textarea/page";
import { useState } from "react";
import Union from "../../../../public/icons/Union.svg";

export default function UploadPost() {
  const [showAddLink, setShowAddLink] = useState(false);

  const handleAddLinkClick = () => {
    setShowAddLink(!showAddLink);
  };
  return (
    <>
      {/* <div className="px-2">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Add New Post</h1>
       
      </div>
        <div className="mb-6 ">
          <Textareas className=" w-full" placeholder="Enter your caption" rows={3} label="description"/>
        </div>
        
        <div className="flex items-center space-x-2 mb-4">
        <Inputs placeholder="Enter tags" text="Tag" label="Tag" className=" w-full" />
        <MSButton text="Add"/>
      </div>
        
        <div className="mb-4">
          <MSButton className="w-full rounded-full" text="Add Link"  onClick={handleAddLinkClick}/>
        </div>
        <div className="mb-4">
          <MSButton className="w-full rounded-full" text="Link Product" />
        </div>
        <div className="mb-4">
          <MSButton className="w-full rounded-full" text="Link Group"/>
        </div>
        <div className="mb-6">
          <MSButton className="w-full rounded-full" text="Add Product"/>
        </div>
        <MSButton className="w-full rounded-full msSecondaryBgColor" text="Post"/>
      <div>
      {showAddLink && (
          <div>
            <MSButton className="mb-6 w-full rounded-full" text="Reset Link" />
            <Inputs placeholder="Link" type="text" className="w-full mb-4" />
            <Inputs placeholder="Price" type="text" className="w-full mb-4" />
            <Inputs placeholder="Category" type="text" className="w-full mb-4" />
            <MSButton
              className="mt-4 bg-gray-400 text-white w-full rounded-full"
              text="Post"
            />
          </div>
        )}  
    </div>
    </div> */}

      <div className="my-8 p-6 border rounded-lg">
        <h1 className="text-xl font-semibold mb-6">Manage Product</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="font-medium mb-4">Post Images</h2>
            <div className="grid grid-cols-2 gap-4">
              <div
                className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex justify-center items-center"
                style={{ height: "367px" }}
              >
                <img src={Union.src} alt="add" />
                <span className="text-gray-500 ml-2">Select From Desktop</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex justify-center items-center">
                  <img src={Union.src} alt="add" />
                </div>
                <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex justify-center items-center">
                  <img src={Union.src} alt="add" />
                </div>
                <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex justify-center items-center">
                  <img src={Union.src} alt="add" />
                </div>
                <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 flex justify-center items-center">
                  <img src={Union.src} alt="add" />
                </div>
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
    </>
  );
}
