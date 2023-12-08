import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useRouter } from "next/navigation";
import style from "../../pages/seller/style.module.css";

interface DashboardTab {
    id: string;
    name: string;
    path: string;
}

interface DynamicListProps {
    tabsAndPathData: DashboardTab[];
}

export const ListItems: React.FC<DynamicListProps> = ({ tabsAndPathData }) => {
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
                            <ChevronRightIcon className={style.iconSize} />
                        </ListItem>
                    </div>
                ))}
            </List>
        </>
    );
};

export default ListItems;
