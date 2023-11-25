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