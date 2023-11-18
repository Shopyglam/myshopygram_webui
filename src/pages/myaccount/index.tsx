import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';
import { myAccountPage } from '../../data/accountNavigation';
import { settingPage } from '../../data/accountNavigation';
import style from './style.module.css';
import { styled } from '@mui/material/styles';
import MuiAccordion, { AccordionProps } from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import { useRouter } from 'next/navigation';

const Accordion = styled((props: AccordionProps) => (
    <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
    border: `none ${theme.palette.divider}`,
    '&:not(:last-child)': {
        borderBottom: 0,
    },
    '&:before': {
        display: 'none',
    },
}));

type Page = {
    name: string;
};
type Tabs = {
    name: string;
};

export default function MyAccount() {
    const router = useRouter();
    const navigate = (path: string) => {
        router.push(path);
    };

    const onEditProfile = () => {
    };

    const goToAccountPages = (page: Page) => {
        switch (page.name) {
            case 'Orders':
                router.push("/myaccount/orders");     // pending page 
                break;
            case 'Address':
                router.push("/myaccount/address");    // pending page 
                break;
            case 'Payments':
                router.push("/myaccount/user-payment");
                break;
            case 'About Us':
                router.push("/myaccount/aboutus");
                break;
            case 'Contact Us':
                router.push("/myaccount/contactus");   // pending page 
                break;
            default:
        }
    };
    const goToSettingPage = (tabs: Tabs) => {
        switch (tabs.name) {
            case 'Terms and Conditions':
                router.push("/myaccount/setting/termsandconditions");
                break;
            case 'Privacy Policy':
                router.push("/myaccount/setting/privacypolicy");
                break;
            case 'Support':
                router.push("/myaccount/setting/supports");
                break;
            case 'FAQs':
                router.push("/myaccount/setting/faq");
                break;
            case 'Returns & Refunds Policy':
                router.push("/myaccount/setting/returnrefundspolicy");
                break;
            case 'Shipping-and-delivery':
                router.push("/myaccount/setting/shippinganddelivery");
                break;
            case 'Log-out':
                // history.push('myaccount/setting/log-out'); 
                break;
            default:
        }
    };
    return (
        <div>
            <h2 className={style.header}>My Account</h2>
            <div>
                <Box sx={{ flexGrow: 2 }}>
                    <Grid container className={style.topMenu}>
                        <Grid xs>
                            <Avatar className={style.avatar} src="/broken-image.jpg" />
                        </Grid>
                        <Grid xs onClick={()=>navigate("/myaccount/following")} className='cursor-pointer'>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>Following</strong>
                        </Grid>
                        <Grid xs onClick={()=>navigate("/myaccount/likes")} className='cursor-pointer'>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>Likes</strong>
                        </Grid>
                        <Grid xs onClick={()=>navigate("/myaccount/wishlist")} className='cursor-pointer'>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>Wishlist</strong>
                        </Grid>
                    </Grid>
                </Box>
            </div>
            <div>
                <Box >
                    <Grid container className={style.userName}>
                        <Grid xs={10.9}>
                            <strong>MYShopygram</strong>
                            <br />
                            <Typography variant="body2" gutterBottom className={style.topography}>
                                MyShopygram@gmail.com
                                <br />
                                9096949202
                            </Typography>
                        </Grid>
                        <Grid onClick={onEditProfile} xs={1.1} className={style.topMenu}>
                            <ModeEditOutlineOutlinedIcon />
                        </Grid>
                    </Grid>
                </Box>
            </div>
            <List className={style.dividers} component="nav" aria-label="account folders">
                {myAccountPage.map((pages, index) => (
                    <div key={index}>
                        <ListItem button divider className={style.buttons}>
                            <ListItemText primary={pages.name} onClick={() => goToAccountPages(pages)} />
                            <ChevronRightIcon className={style.iconSize} />
                        </ListItem>

                    </div>
                ))}

                <Accordion className='shadow-none'>
                    <AccordionSummary
                        expandIcon={<ChevronRightIcon className={style.iconSize} />
                        }
                    >
                        <Typography>Setting</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography>
                            {settingPage.map((tabs, index) => (
                                <div key={index}>
                                    <ListItem button divider className={style.buttons}>
                                        <ListItemText primary={tabs.name} onClick={() => goToSettingPage(tabs)} />
                                        <ChevronRightIcon className={style.iconSize} />
                                    </ListItem>
                                </div>
                            ))
                            }
                        </Typography>
                    </AccordionDetails>
                </Accordion>
                <hr />
            </List>
        </div>
    );
}