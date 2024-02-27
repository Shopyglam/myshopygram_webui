import { Avatar, Badge, Button, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";

export default function ManageProductCardWeb() {
  // Sample product data
  const products = [
    {
      styleNo: "#4844458",
      productName: "Black Mat With Boosted Sound",
      brandName: "Krockers",
      sizes: 8,
      quantity: 14,
      colors: 5,
      status: "Promote",
      action: "Active",
      img:'https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012629979155_shopygram_image.webp'
    },
    {
      styleNo: "#4844458",
      productName: "Black Mat With Boosted Sound",
      brandName: "Krockers",
      sizes: 8,
      quantity: 14,
      colors: 5,
      status: "Promote",
      action: "Deactive",
      img:'https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012629979155_shopygram_image.webp'
    },
    // Add more product objects as needed
  ];

  return (
    <div className="container my-8">
      <h1 className="text-2xl font-semibold mb-6">Manage Product</h1>
      <div className="overflow-x-auto">
        <Table>
          <TableHead style={{ backgroundColor: '#F8F8F8', marginBottom: '10px', font: 'font-semibold' }}>
            <TableRow>
              <TableCell>Style No</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Brand Name</TableCell>
              <TableCell>Sizes</TableCell>
              <TableCell>QTY</TableCell>
              <TableCell>Colors</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          <TableHead style={{ backgroundColor: 'white', marginBottom: '10px', font: 'font-semibold' }}></TableHead>
          <TableBody style={{ border: ' 1px solid lightgray', borderRadius: '10px', }}>
            {products.map((product, index) => (
              <TableRow key={index}>
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <div>
                      <div className="font-medium">{`Style no ${product.styleNo}`}</div>
                      <div className="text-sm text-gray-500">{product.productName}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell style={{alignItems:'center',display:'inline-flex'}}>
                  <img src={product.img} alt="product.productName" style={{height:'100px',marginRight:'10px'}}/>
                  {product.productName}
                  </TableCell>
                <TableCell>{product.brandName}</TableCell>
                <TableCell>{product.sizes}</TableCell>
                <TableCell>{product.quantity}</TableCell>
                <TableCell>{product.colors}</TableCell>
                <TableCell>
                  <Badge>{product.status}</Badge>
                </TableCell>
                <TableCell>
                  {product.action}
                </TableCell>
                <TableCell>
                  <Button>Edit</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
