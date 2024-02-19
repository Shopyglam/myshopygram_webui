import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { CardActionArea } from '@mui/material';
import SubHeader from '../../../components/Shared/subheader/page';
import { MSButton } from '../../../components/Shared/button/page';
import Tick from '../../../public/icons/108f022c0c40a33f17ef0f008672f648.gif'
import { Metadata } from 'next';
import { siteMetadata } from '@/data/siteMetadata';
// import { orderConfirmation } from '../../../core/constant';

  
const pageTitle = 'Order Confirm';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

export default function Confirmation({headPoint="Congratulations",decription="Your Order has been placed Succesfully",headerText="Order Confirmation"}) {
    return (
        <>
        <SubHeader title={headerText}/>
      <Card className='mt-2 rounded-2xl'>
        <div>
        <img src={Tick.src} alt="tick" width='100px' height='100px' className='text-center align-middle justify-center mx-auto'/>
        </div>
          <CardContent>
            <Typography variant="h5" className='text-center'>
            {headPoint}
            </Typography>
            <p className='text-center'>
            {decription}
            </p>
          </CardContent>
        <MSButton text='Continue Shopping' color='msSecondaryBgColor' className='w-full h-59 rounded-full my-4'/>
      </Card>
      </>
    );
  }