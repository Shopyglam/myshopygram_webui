'use client';
import React from "react";
import dynamic from "next/dynamic";
const ShareOnSocial = dynamic(() => import("react-share-on-social"), {
  ssr: false,
});
interface ShareData {
  shareButtons?: any;
  path?: string;
  textToShare?: string;
  linkTitle?: string;
  linkMetaDesc?: string;
}
export default function Share({
  shareButtons=<button>Share this product</button>,
  path = "",
  textToShare = "Check out this awesome content!",
  linkTitle = "Awesome Content",
  linkMetaDesc = "This is really cool!",
}: ShareData) {
  return (
    <>
      <ShareOnSocial
        textToShare={textToShare}
        link={path}
        linkTitle={linkTitle}
        linkMetaDesc={linkMetaDesc}
        noReferer
      >
        {shareButtons}
      </ShareOnSocial>
    </>
  );
}
