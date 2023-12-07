


// Account Navigation
export const accountPage = "My Account"
export const following = "Following";
export const likes = "Likes";
export const wishlist = "Wishlist";

// seller dashboard  Navigation

export const dashboardPage = "Dashboard"
export const products = "Products";
export const posts = "Posts";
export const followers = "Followers";

//  Setting Navigation
export interface SettingTabs {
  id: string;
  name: string;
}




// Orders Tabs
export interface OrderTabs {
  id: string;
  label: string;
}

export const ordersTabs: OrderTabs[] = [
  { id: '1', label: 'All' },
  { id: '2', label: 'Ordered' },
  { id: '3', label: 'Accepted' },
  { id: '4', label: 'Ready' },
  { id: '5', label: 'Shipped' },
  { id: '6', label: 'Delivered' },
  { id: '7', label: 'Cancelled' },
  { id: '8', label: 'Failed' },
  { id: '9', label: 'Undelivered' },
  { id: '10', label: 'Return Requested' },
  { id: '11', label: 'Return Approved' },
  { id: '12', label: 'Return Shipped' },
  { id: '13', label: 'Return Received' },
  { id: '14', label: 'Refunded' },
]