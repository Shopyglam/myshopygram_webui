// Account Navigation
export interface AccountTab {
  id: string;
  name: string;
}

export const myAccountPage: AccountTab[] = [
  { id: '1', name: 'Orders' },
  { id: '2', name: 'Address' },
  { id: '3', name: 'Payments' },
  { id: '4', name: 'About Us' },
  { id: '5', name: 'Contact Us' },
];

//  Setting Navigation
export interface SettingTabs {
  id: string;
  name: string;
}

export const settingPage: SettingTabs[] = [
  { id: '1', name: 'Terms and Conditions' },
  { id: '2', name: 'Privacy Policy' },
  { id: '3', name: 'Support' },
  { id: '4', name: 'FAQs' },
  { id: '5', name: 'Returns & Refunds Policy' },
  { id: '6', name: 'Shipping-and-delivery' },
  { id: '7', name: 'Log-out' },
  { id: '8', name: 'Cancel' },
];

// seller dashboard  Navigation

export interface DashboardTab {
  id: string;
  name: string;
}

export const sellerDashboardPage: DashboardTab[] = [
  { id: '1', name: 'My Shop' },
  { id: '2', name: 'Products' },
  { id: '3', name: 'Inventory' },
  { id: '4', name: 'Manage Post' },
  { id: '5', name: 'Orders' },
  { id: '6', name: 'Sales Report' },
  { id: '7', name: 'Payment' },
  { id: '8', name: 'Dispute' },
  { id: '9', name: 'Reseller Products' },
  { id: '10', name: 'Reseller Commission' },
  { id: '11', name: 'Pickup Address' },
  { id: '12', name: 'Watch and learn' },
  { id: '13', name: 'FAQs' },
  { id: '14', name: 'Terms & Conditions' },
];