import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import styles from './style.module.css';

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

interface TabsProperties {
    labelFirst?: string;
    labelSecond?: string;
    labelThird?: string;
    firstData?: string;
    secondData?: string;
    thirdData?: string;
}

const CustomTabPanel: React.FC<TabPanelProps> = ({ children, value, index, ...other }) => (
    <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
    >
        {value === index && (
            <Box sx={{ p: 3 }}>
                <Typography>
                    {children}
                </Typography>
            </Box>
        )}
    </div>
);

const tabProps = (index: number) => ({
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
});

const BasicTabs: React.FC<TabsProperties> = (
    {
        labelFirst = "Active",
        labelSecond = "Inactive",
        labelThird = "Promoted",
        firstData = "This Active Page ",
        secondData = "This is Inactive Page",
        thirdData = "This is Promoted page"
    }
) => {
    const [value, setValue] = React.useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (
        <Box sx={{ width: '100%' }}>
            <Box sx={{ borderBottom: '1px solid divider' }}>
                <Tabs
                    variant="fullWidth"
                    value={value}
                    onChange={handleChange}
                    aria-label="full width tabs example"
                >
                    <Tab
                        label={labelFirst}
                        className={styles.tabsLayout}
                        {...tabProps(0)}
                    />
                    <Tab
                        label={labelSecond}
                        className={styles.tabsLayout}
                        {...tabProps(1)}
                    />
                    <Tab
                        label={labelThird}
                        className='normal-case font-bold hover:bg-[#F8FAFA]'
                        {...tabProps(2)}
                    />
                </Tabs>
            </Box>
            <CustomTabPanel value={value} index={0}>
                {firstData}
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
                {secondData}
            </CustomTabPanel>
            <CustomTabPanel value={value} index={2}>
                {thirdData}
            </CustomTabPanel>
        </Box>
    );
};

export default BasicTabs;
