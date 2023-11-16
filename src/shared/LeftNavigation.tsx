import React, { useState } from "react";
import {
    Drawer,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Typography,
} from "@mui/material";
import styles from '../shared/LeftNavigations.module.css'

export default function LeftNavigation(prop: any) {
    console.log(prop);
    const [value, setValue] = useState('recents');
    const handleChange = (newValue: any) => {
        
        setValue(newValue);
    };
    return (
        <div>
            <Drawer className={styles.mobileDrawer} variant="permanent" anchor="left">
                <Typography
                    variant="h6"
                    noWrap
                    component="div"
                >
                    <img src={prop.logo} className="m-2" width='160px' height='40px' alt="logo" />
                </Typography>
                <List>
                    {prop?.tabData?.map((tab: any) => (
                        <ListItem
                            key={tab.value}
                            button
                            selected={value === tab.value}
                            onClick={() => handleChange(tab.value)}
                        >
                            <ListItemIcon>
                                {value === tab.value ? tab.selectedIcon : tab.unselectedIcon}
                            </ListItemIcon>
                            <ListItemText primary={tab.value} />
                        </ListItem>
                    ))}
                    {prop?.headerData?.map((tab: any) => (
                        <ListItem
                            key={tab.value}
                            button
                            selected={value === tab.value}
                            onClick={() => handleChange(tab.value)}
                        >
                            <ListItemIcon>
                                {value === tab.value ? tab.selectedIcon : tab.unselectedIcon}
                            </ListItemIcon>
                            <ListItemText primary={tab.value} />
                        </ListItem>
                    ))}
                </List>
            </Drawer>
        </div>
    );
}