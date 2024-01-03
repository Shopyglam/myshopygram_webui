import Avatar from "@mui/material/Avatar";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import IconButton from "@mui/material/IconButton";
import { BottomDrawer } from "../../components/drawer/page";
import styles from "../../app/post-detail/style.module.css";
import MoreVertOutlinedIcon from "@mui/icons-material/MoreVertOutlined";
import { MSButton } from "../../components/button/page";
import Grid from "@mui/material/Grid";
import IconButtons from "../../components/icon-button/page";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import PostCard from "../../components/post-cards/page";
import { Swiper, SwiperSlide } from "swiper/react";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import "swiper/swiper-bundle.css";
import commentIcon from "../../public/icons/icons comment.svg";
import shareIcon from "../../public/icons/icons share.svg";
import Share from "../../components/share/page";
import { POST_DETAIL } from "../../core/routes";
import ContentHeader from "../../components/content-header/page";
import nitification2 from '../../public/icons/shape (3).svg'
import nitification from '../../public/icons/Fill notification.svg'
import grid from '../../public/icons/grid-4.svg'
import grid2 from '../../public/icons/Category vector (1).svg'
import wishlist2 from '../../public/icons/Fill Wishlist (1).svg'
import wishlist from '../../public/icons/Wishlist (1).svg'
import setting from '../../public/icons/Settings (1).svg'
import { Metadata } from "next";


export const metadata: Metadata = {
  title: 'Post Detail page page',
  description: 'This is post detail Page',
}

export default function PostDetail() {
  let datad = [
    {
      name: "Hide Post",
      id: "1",
    },
    { name: "Turn of notification for newShirt", id: "2" },
    { name: "Report Post", id: "3" },

    { name: "Cancle", id: "4" },
  ];
  const itemData = [ 
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895541870_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895541870_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895541870_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895541870_shopygram_image.webp",
      ],
      title: "Storage",
      id: 1,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
      ],
      title: "Storage",
      id: 1,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
      ],
      title: "Storage",
      id: 1,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
      ],
      title: "Storage",
      id: 1,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
      ],
      title: "Storage",
      id: 1,
    },
  ];

  let headerData = [
    {
      value: 'Notification',
      selectedIcon: nitification.src,
      unselectedIcon: nitification2.src,
      path: '/notification'
    },
    {
      value: 'Wishlist',
      unselectedIcon: wishlist.src,
      selectedIcon: wishlist2.src,
      path: '/myaccount/wishlist'
    },
    {
      value: 'Categrory',
      selectedIcon: grid2.src,
      unselectedIcon: grid.src,
      path: '/categrory'

    },
    {
      value: 'Setting',
      selectedIcon: setting.src,
      unselectedIcon: setting.src,
      path: ''
    },
  ]
  const setCommentModalOpen = () => {
    console.log("Open Modal");
  };

  return (
    <div className="mb-10">
      <ContentHeader  headerData={headerData}/>
      {/* <Card className="shadow-none">
        <Grid container spacing={1}>
          <Grid item xs={1}>
            <IconButtons
              iconName={<ChevronLeftIcon className="text-3xl mt-2" />}
            />
          </Grid>
          <Grid item xs={11}>
            <CardHeader
              className={styles.profileCard}
              avatar={
                <div>
                  <Avatar className="inline-block m-0">
                    <img
                      src={`https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971924695441_shopygram_image.webp`}
                      alt="profile"
                    />
                  </Avatar>
                </div>
              }
              action={
                <div>
                  <MSButton
                    color="msSecondaryBgColor"
                    text="Following"
                    className="rounded-full"
                  />
                  <IconButton aria-label="settings" className="mr-1">
                    <BottomDrawer
                      buttonName={<MoreVertOutlinedIcon />}
                      tabsAndPathData={datad}
                      showIcon={false}
                    />
                  </IconButton>
                </div>
              }
            />
          </Grid>
        </Grid>
      </Card> */}
      {/*  */}
      <Card className={`h-16 mb-2.5 pl-3 ${styles.header}`}>
        <IconButton edge="start" color="inherit">
          <ChevronLeftIcon className="text-3xl" />
        </IconButton>
        <div className="flex">
          <div className="mr-1">
            <Avatar src={itemData[0].img[0]} />
          </div>
          <div className="m-auto">
            <p className={`fs-13 font-medium`}>{"The Fancy Label"}</p>
          </div>
        </div>
        <MSButton
          size="small"
          color="msSecondaryBgColor"
          text="Following"
          className="ml-5 rounded-2xl px-3.5 h-7 fs-12"
        />
        <IconButton aria-label="settings" className="h-7 ml-3">
          <BottomDrawer
            buttonName={<MoreVertOutlinedIcon />}
            tabsAndPathData={datad}
            showIcon={false}
          />
        </IconButton>
      </Card>

      {/*  */}
      <div>
        <Grid container spacing={0.5} className="mb-2">
          <Grid item xs={12} md={4}>
            <div>
              <img
                src={itemData[0].img[0]}
                alt=""
                className="rounded-lg"
                style={{ width: "345px", height: "543px", maxWidth: "100%" }}
              />
              {/* <div className={`${styles.bottomtoplefts}`}>
                <FavoriteBorderOutlinedIcon className="text-white mb-2 text-3xl" />
                <img
                  src={commentIcon.src}
                  alt="comment"
                  width="30px"
                  onClick={() => setCommentModalOpen()}
                />
                <Share
                  path={POST_DETAIL}
                  shareButtons={
                    <img
                      src={shareIcon.src}
                      alt="share"
                      width="30px"
                      className="mt-2"
                    />
                  }
                />
              </div> */}
            </div>
          </Grid>
          <Grid
            item
            xs={12}
            md={8}
            container
            justifyContent="flex-start"
            spacing={1}
          >
            {itemData[0].img.map((x) => (
              <Grid item xs={4} key={x}>
                <img
                  src={x}
                  alt=""
                  className="rounded-lg"
                  style={{ width: "225px", height: "268px", maxWidth: "100%" }}
                />
              </Grid>
            ))}
          </Grid>
        </Grid>
        <p className="ml-3 mb-2">{itemData[0].title}</p>
        <MSButton
          color="msSecondaryBgColor"
          text="Shop Now"
          className={`rounded-full h-9 ${styles.btn_wid}`}
        />
      </div>
      <div>
        <div className={`${styles.centerContainer}`}>
          <img
            src={itemData[0].img[0]}
            alt="Profile-picture"
            width="80px"
            className="rounded-3xl mt-2 mx-auto"
          />
        </div>
        <div className={styles.container}>
          <div className={styles.hrLines}>
            <h4 className={`${styles.hrLines}`}>
              <p className={`${styles.text} fs-14`}>More From</p>
            </h4>
          </div>
          <p className={`${styles.subtitle} fs-16`}>{"abcde"}</p>
        </div>
      </div>
      <PostCard imagesList={itemData} />
      <div>
        <h4
          className={`text-center ${styles.hrLines}`}
          style={{ marginBottom: "0px!important" }}
        >
          <p className={`${styles.text}`}>Similar</p>
        </h4>
      </div>
      <PostCard imagesList={itemData} />
    </div>
  );
}
