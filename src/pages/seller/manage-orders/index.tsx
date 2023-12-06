import * as React from 'react';
import Box from '@mui/material/Box';
import Tabs, { tabsClasses } from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import SubHeader from '../../../component/subheader';
import { ordersTabs } from '../../../data/navigations';
import styles from './style.module.css'
import { manageOrders } from '../../../data/pageTitles';

export function ManageOrders() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const renderTabContent = () => {
    const selectedTab = ordersTabs[value];

    switch (selectedTab?.id) {
      case '1':
        return <div>0000000</div>;
      case '2':
        return <div>1111111</div>;
      case '3':
        return <div>2222222</div>;
      case '4':
        return <div>3333333</div>;
      case '5':
        return <div>4444444</div>;
      case '6':
        return <div>5555555</div>;
      case '7':
        return <div>6666666</div>;
      case '8':
        return <div>7777777</div>;
      case '9':
        return <div>8888888</div>;
      case '10':
        return <div>9999999</div>;
      case '11':
        return <div>1010101</div>;
      case '12':
        return <div>11.11.11</div>;
      case '13':
        return <div>12121212</div>;
      case '14':
        return <div>13131313</div>;
      default:
        return null;
    }
  };

  return (
    <>
      <SubHeader title={manageOrders} />
      <Box
        sx={{
          flexGrow: 1,
          width: '100%'
        }}
      >
        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons
          aria-label="visible arrows tabs example"
          sx={{
            [`& .${tabsClasses.scrollButtons}`]: {
              '&.Mui-disabled': { opacity: 0.2 },
            },
          }}
        >
          {ordersTabs.map((tab) => (
            <Tab key={tab.id} label={tab.label}
              className='pl-1 pr-5 normal-case'
            />
          ))}
        </Tabs>
        {renderTabContent()}
      </Box>
    </>
  );
}

export default ManageOrders;
