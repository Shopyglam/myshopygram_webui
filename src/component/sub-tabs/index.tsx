import React, { useState, SyntheticEvent, ReactNode } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import styles from './style.module.css';
interface TabPanelProps {
    children?: ReactNode;
    index: number;
    value: number;
}
interface TabData {
    label: string;
    index: number;
    className: string;
    data: ReactNode;
}
interface TabsProperties {
    labelFirst?: string;
    labelSecond?: string;
    labelThird?: string;
    firstData?: ReactNode;
    secondData?: ReactNode;
    thirdData?: ReactNode;
}

const CustomTabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => (
    <div role="tabpanel" hidden={value !== index} id={`simple-tabpanel-${index}`} aria-labelledby={`simple-tab-${index}`}>
        {value === index && (
            <Box sx={{ p: 3 }}>
                <Typography>{children}</Typography>
            </Box>
        )}
    </div>
);

const tabProps = (index: number) => ({
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
});

const BasicTabs: React.FC<TabsProperties> = ({
    labelFirst = "Active",
    labelSecond = "Inactive",
    labelThird = "Promoted",
    firstData = null,
    secondData = null,
    thirdData = null
}) => {
    const [value, setValue] = useState(0);

    const handleChange = (event: SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    const tabData: TabData[] = [
        { label: labelFirst, index: 0, className: styles.tabsLayout, data: firstData },
        { label: labelSecond, index: 1, className: styles.tabsLayout, data: secondData },
        { label: labelThird, index: 2, className: 'normal-case font-bold hover:bg-[#F8FAFA]', data: thirdData },
    ];

    return (
        <>
            <Box sx={{ width: '100%' }}>
                <Box sx={{ borderBottom: '1px solid divider' }}>
                    <Tabs
                        variant="fullWidth"
                        value={value}
                        onChange={handleChange}
                        aria-label="full width tabs example"
                    >
                        {tabData.map((tab) => (
                            <Tab key={tab.index} {...tab} {...tabProps(tab.index)} />
                        ))}
                    </Tabs>
                </Box>
                {tabData.map((tab) => (
                    <CustomTabPanel
                        key={tab.index}
                        value={value}
                        index={tab.index}
                    >
                        {tab.data}
                    </CustomTabPanel>
                ))}
            </Box>
        </>
    );
};

export default BasicTabs;
