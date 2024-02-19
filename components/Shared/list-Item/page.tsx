"use client"
import React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useRouter } from "next/navigation";
import style from '../../../app/seller/style.module.css'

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

export const ListItems: React.FC<DynamicListProps> = ({ 
    tabsAndPathData = defaultTabsAndPathData, showIcon = true 
}) => {
    const router = useRouter();

    const goToSellerPage = (path: string) => {
        router.push(path);
    };

    return (
        <>
            <List className={style.dividers} component="nav" aria-label="account folders">
                {tabsAndPathData.map((page) => (
                    <div key={page.id}>
                        <ListItem button divider className={style.buttons} onClick={() => goToSellerPage(page.path)}>
                            <ListItemText primary={page.name} />
                            {showIcon && <ChevronRightIcon className={style.iconSize} />}
                        </ListItem>
                    </div>
                ))}
            </List>
        </>
    );
};

export default ListItems;
