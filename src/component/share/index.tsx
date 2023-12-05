import React from "react";
import dynamic from "next/dynamic";
const ShareOnSocial = dynamic(() => import("react-share-on-social"), {
  ssr: false,
});
interface ShareData{
    shareButtons?:any;
}
export default function Share({shareButtons={}}:ShareData) {
  return (
    <>
      <ShareOnSocial
        textToShare="Check out this awesome content!"
        link="https://example.com"
        linkTitle="Awesome Content"
        linkMetaDesc="This is really cool!"
        noReferer
      >
        {shareButtons}
      </ShareOnSocial>
    </>
  );
}
