import React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { useTheme } from '@mui/material/styles';
import style from "./style.module.css";
import { useRouter } from 'next/router';

type Anchor = 'bottom';
type SettingTabs = { 
    id: string; 
    name: string;
};

interface DynamicData {
    buttonName?:  React.ReactNode|string;
    data?: SettingTabs[];
}

export const BottomDrawer: React.FC<DynamicData> = (
    { 
        buttonName = 'Button', 
        data = [] 
    }) => {
    const theme = useTheme();
    const [state, setState] = React.useState({
        bottom: false,
    });

    const router = useRouter();

    const toggleDrawer = (anchor: Anchor, open: boolean) => (
        event: React.KeyboardEvent | React.MouseEvent
    ) => {
        if (
            event.type === 'keydown' &&
            ((event as React.KeyboardEvent).key === 'Tab' ||
                (event as React.KeyboardEvent).key === 'Shift')
        ) {
            return;
        }
        setState({ ...state, [anchor]: open });
    };

    const handleItemClick = (item: SettingTabs) => {
        switch (item.name) {
            case 'Terms and Conditions':
                router.push("/myaccount/setting/termsandconditions");
                break;
            case 'Privacy Policy':
                router.push("/myaccount/setting/privacypolicy");
                break;
            case 'Support':
                router.push("/myaccount/setting/support");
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
        setState({ ...state, bottom: false });
    };

    const list = (anchor: Anchor) => (
        <Box
            role="presentation"
            onClick={toggleDrawer(anchor, false)}
            onKeyDown={toggleDrawer(anchor, false)}
        >
            <List>
                {data.map((item) => (
                    <ListItem button key={item.id} onClick={() => handleItemClick(item)}>
                        <ListItemText primary={item.name} />
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <div>
            <p
                className='p-0'
                onClick={toggleDrawer('bottom', true)}
            >
                {buttonName}
            </p>
            <Drawer
                PaperProps={{
                    sx: {
                        width: "65%",
                        [theme.breakpoints.down('md')]: {
                            width: "65%", 
                        },
                        [theme.breakpoints.down('sm')]: {
                            width: "100%", 
                        },
                        margin: "auto", 
                    },
                }}
                anchor="bottom"
                open={state.bottom}
                onClose={toggleDrawer('bottom', false)}
            >
                {list('bottom')}
            </Drawer>
        </div>
    );
};
