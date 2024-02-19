"use client"
import { MSButton } from "@/components/Shared/button/page";
import Inputs from "@/components/Shared/input/page";
import Textareas from "@/components/Shared/textarea/page";
import { useState } from "react";


export default function UploadPost() {
    const [showAddLink, setShowAddLink] = useState(false);

    const handleAddLinkClick = () => {
      setShowAddLink(!showAddLink);
    };
  return (
    <>
    <div className="px-2">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Add New Post</h1>
        {/* <Button className="text-sm">
          GO BACK
        </Button> */}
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
     

      {/* add link */}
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
    </div>
    </>
  )
}

