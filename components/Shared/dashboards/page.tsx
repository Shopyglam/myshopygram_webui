'use client';
import React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useRouter } from "next/navigation";
import style from '../../../app/seller/style.module.css'
import styles from './style.module.css'
import { useIsMobile } from "@/core/constant";

interface DashboardTab {
    id: string;
    name: string;
    path: string;
}

interface DynamicListProps {
    tabsAndPathData?: DashboardTab[];
    showIcon?: boolean;
}

const defaultTabsAndPathData: DashboardTab[] = [
    { id: "1", name: "Default Tab 1", path: "/default-tab-1" },
    { id: "2", name: "Default Tab 2", path: "/default-tab-2" },
];

const DashboardSideBar: React.FC<DynamicListProps> = ({
    tabsAndPathData = defaultTabsAndPathData, showIcon = true
}) => {
    const isMobile = useIsMobile();
    const router = useRouter();

    const goToSellerPage = (path: string) => {
        router.push(path);
    };

    return (
        <>
        {!isMobile? 
         <List className={`bgBlack msWhiteColor pl-4 py-4 ${styles.sideBar}`}>
         <ListItem button className={style.buttons} onClick={() => goToSellerPage("")}>
             <ListItemText primary={"Dashboard"} />
         </ListItem>
         {tabsAndPathData.map((page) => (
             <div key={page.id}>
                 <ListItem button className={style.buttons} onClick={() => goToSellerPage(page.path)}>
                     <ListItemText primary={page.name} />
                 </ListItem>
             </div>
         ))}

     </List>
     :''
    }
           
        </>
    );
};

export default DashboardSideBar;
