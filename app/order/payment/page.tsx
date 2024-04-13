// import React from "react";
// import SubHeader from "../../../components/Shared/subheader/page";
// import PaymentCard from "../../../components/Shared/payment-card/page";
// import { Grid } from "@mui/material";
// import { AddressListCard } from "../../../components/Shared/address-list-card/page";
// import OrderDetailsCard from "../../../components/Shared/order-details-card/page";
// import { Metadata } from "next";
// import { siteMetadata } from "@/data/siteMetadata";
// import gpayIcon from "../../../public/icons/gpay 1.svg"
// import debitCardIcon from "../../../public/icons/credit-card.svg"
// import cashIcon from "../../../public/icons/banknotes 1.svg"
// import Filter from "@/components/Shared/shop-filter/page";
// import { genPageMetadata } from "@/app/seo";


// const pageTitle = 'Payment';

// export const metadata: Metadata = genPageMetadata({
//   title: pageTitle,
//   description: 'page description',
// })

// export default function PaymentType() {
//   return (
//     <>
//       <SubHeader title={pageTitle} />
//           <PaymentCard text="Google Pay" icon={gpayIcon.src}/>
//           <PaymentCard text="Credit / Debit Card" icon={debitCardIcon.src}/>
//           {/* <PaymentCard text="UPI" icon=""/>
//           <PaymentCard text="Net Banking" icon=""/>
//           <PaymentCard text="Wallet" icon=""/> */}
//           <PaymentCard text="Cash on Delivery" className="w-full" icon={cashIcon.src}/>
//           <Filter/>

//     </>
//   );
// }


"use client"
import Inputs from '@/components/Shared/input/page';
import React, { useState } from 'react';
import { Button, Typography, TextField, Paper, Grid, Container, Divider, Switch, FormControlLabel } from '@mui/material';
import { styled } from '@mui/system';
import QRCode from 'qrcode.react';
import { MSButton } from '@/components/Shared/button/page';
import upi from '../../../public/icons/upi.png'
import card from '../../../public/icons/card.png'
import net from '../../../public/icons/net.png'
import cod from '../../../public/icons/cod.png'
import { validateOnlyNumbers, validateRequiredField } from '@/helpers/formValidation';
import Accordion from '@/components/Shared/Accordion/page';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import { FormControl, Radio, RadioGroup, } from '@mui/material';


const StyledContainer = styled(Container)(({ theme }) => ({
  padding: theme.spacing(4),
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  textAlign: 'center',
  borderRadius: '16px',
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
}));

const QRCodeContainer = styled(Grid)(({ theme }) => ({
  marginBottom: theme.spacing(4),
}));

const TextFieldContainer = styled(Grid)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));
const netBankingOptions = [
  { label: 'Option 1 Net Banking', value: 'option1_net', bank: 'Bank 1', logo: '/images/bank1.png' },
  { label: 'Option 2 Net Banking', value: 'option2_net', bank: 'Bank 2', logo: '/images/bank2.png' },
  { label: 'Option 3 Net Banking', value: 'option3_net', bank: 'Bank 3', logo: '/images/bank3.png' },
  // Adding an option with a bank image
  { label: 'Option with Bank Image', value: 'option_img', bank: 'Bank with Image', logo: '/images/bank_image.png' },
];

const filterOptions = createFilterOptions({
  stringify: (option: any) => option.label,
});



const PaymentType: React.FC = () => {

  const [formData, setFormData] = useState({
    cardNumber: '',
    expirationDate: '',
    cardHolderName: '',
    cvv: '',
  });

  const [errors, setErrors] = useState({
    cardNumber: '',
    expirationDate: '',
    cardHolderName: '',
    cvv: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = {
      cardNumber: validateRequiredField(formData.cardNumber) || validateOnlyNumbers(formData.cardNumber),
      expirationDate: validateRequiredField(formData.expirationDate),
      cardHolderName: validateRequiredField(formData.cardHolderName),
      cvv: validateRequiredField(formData.cvv) || validateOnlyNumbers(formData.cvv),
    };
    setErrors(newErrors);

    if (Object.values(newErrors).every(error => !error)) {
      console.log('Form submitted successfully!');
    } else {
      console.log('Form has errors..');
    }
  };
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleOptionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedOption((event.target as HTMLInputElement).value);
  };
  return (
    <div>
      <Accordion title="UPI" imageSrc={upi.src}>
        <StyledContainer maxWidth="sm">
          <StyledPaper>
            <QRCodeContainer container justifyContent="center">
              <Grid item>
                <QRCode value="Your QR code value here" size={160} />
              </Grid>
            </QRCodeContainer>
            <Typography variant="h5" gutterBottom>
              Pay with UPI QR Code
            </Typography>
            <Typography variant="body1" gutterBottom>
              Scan QR code with any UPI app to proceed with payment.
            </Typography>
            <Divider style={{ margin: '16px 0' }} />
            <Typography variant="body1" gutterBottom>
              OR
            </Typography>
            <TextFieldContainer container justifyContent="center">
              <Grid item xs={12}>
                <TextField label="Pay with UPI ID" fullWidth />
              </Grid>
            </TextFieldContainer>
            <MSButton
              text='Next'
            />
          </StyledPaper>
        </StyledContainer>
      </Accordion>

      <Accordion title="Credit Card" imageSrc={card.src}>
        <div className='text-center '>
          <p>Enter Card Details</p>
          <form onSubmit={handleSubmit}>
            <div className='flex mt-5 justify-center'>
              <Inputs
                label="Card Number"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                className="w-80"
              />
              <Inputs
                label="MM/YY"
                name="expirationDate"
                value={formData.expirationDate}
                onChange={handleChange}
                className='w-32 ml-4'
              />
            </div>
            <div className='flex mt-4 justify-center'>
              <Inputs
                label="Card Holder Name"
                name="cardHolderName"
                value={formData.cardHolderName}
                onChange={handleChange}
                className="w-80"
              />
              <Inputs
                label="CVV"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                className="w-32 ml-4"
              />
            </div>
            <MSButton
              type="submit"
              className='mt-5 '
              text="Submit"
            />
          </form>
        </div>
      </Accordion>

      <Accordion title="Debit Card" imageSrc={card.src}>
        <div className='text-center '>
          <p>Enter Card Details</p>
          <form onSubmit={handleSubmit}>
            <div className='flex mt-5 justify-center'>
              <Inputs
                label="Card Number"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleChange}
                className="w-80"
              />
              <Inputs
                label="MM/YY"
                name="expirationDate"
                value={formData.expirationDate}
                onChange={handleChange}
                className='w-32 ml-4'
              />
            </div>
            <div className='flex mt-4 justify-center'>
              <Inputs
                label="Card Holder Name"
                name="cardHolderName"
                value={formData.cardHolderName}
                onChange={handleChange}
                className="w-80"
              />
              <Inputs
                label="CVV"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                className="w-32 ml-4"
              />
            </div>
            <MSButton
              type="submit"
              className='mt-5 '
              text="Submit"
            />
          </form>
        </div>
      </Accordion>

      {/* <Accordion title="Net Banking" imageSrc={net.src} >
        <div>

          <Autocomplete
            value={selectedOption}
            onChange={(event, newValue) => {
              setSelectedOption(newValue);
            }}
            filterOptions={filterOptions}
            options={netBankingOptions}
            getOptionLabel={(option) => option.label}
            renderOption={(props, option) => (
              <li {...props}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <img src={option.logo} alt={option.bank} style={{ width: '30px', height: '30px', marginRight: '10px', borderRadius: '50%' }} />
                  <Typography>{option.bank}</Typography>
                  <Typography style={{ marginLeft: '10px' }}>{option.label}</Typography>
                </div>
              </li>
            )}
            renderInput={(params) => <TextField {...params} label="Net Banking Options" />}
          />
          <FormControl component="fieldset">
            <RadioGroup aria-label="net-banking-options" name="net-banking-options" value={selectedOption} onChange={handleOptionChange}>
              {netBankingOptions.map((option) => (
                <FormControlLabel
                  key={option.value}
                  value={option.value}
                  control={<Radio />}
                  label={
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <img src={option.logo} alt={option.bank} style={{ width: '30px', height: '30px', borderRadius: '50%', marginRight: '10px' }} />
                      <Typography>{option.bank}</Typography>
                      <Typography style={{ marginLeft: '10px' }}>{option.label}</Typography>
                    </div>
                  }
                />
              ))}
            </RadioGroup>
          </FormControl>
        </div>

      </Accordion> */}

      <Accordion title="Cash on Delivery" imageSrc={cod.src}>
        <div className='text-center'>
          <MSButton
            type="submit"
            className='mt-5 '
            text="Next"
          />
        </div>

      </Accordion>
    </div>
  );
};

export default PaymentType;

