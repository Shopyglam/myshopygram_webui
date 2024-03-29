import SubHeader from "@/components/Shared/subheader/page";
import { Avatar, Badge } from "@mui/material";

export default function OrderDetail(){
    return(
        <>
    <SubHeader title="Order Detail"/>
    <div className="my-8 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Order Details</h2>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex space-x-4">
        <img
            alt="Product"
            className="rounded mr-4"
            height="80"
            src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012485214871_shopygram_image.webp"
            style={{
              aspectRatio: "80/80",
              objectFit: "cover",
            }}
            width="80"
          />
          <div className="flex flex-col justify-center ">
            <h3 className="text-lg font-medium">Krockers T-shirts</h3>
            <div className="flex mt-2 space-x-2">
              <div>
                <h4 className="text-sm font-semibold">Order ID</h4>
                <p className="text-sm">7125-689229-6238</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold">SKU ID</h4>
                <p className="text-sm">4844458589</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold">Size</h4>
                <p className="text-sm">32</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold">QTY</h4>
                <p className="text-sm">1</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-8">
      {/* <div className="grid grid-cols-2 gap-8 mb-6"> */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Sale Details</h3>
          <div className="space-y-1">
            <div className="flex justify-between font-semibold space-x-2">
              <div>Total Revenue (Incl.GST)</div>
              <div>₹748</div>
            </div>
            <div className="flex justify-between space-x-2">
              <div>Sale Revenue (Wrong/Defective Returns Price)</div>
              <div>₹48</div>
            </div>
            <div className="flex justify-between space-x-2">
              <div>Shipping Revenue</div>
              <div>₹48</div>
            </div>
            <div className="flex justify-between space-x-2">
              <div>Sales Returns</div>
              <div>-₹486</div>
            </div>
            <div className="flex justify-between space-x-2">
              <div>Shipping Returns</div>
              <div>-₹48</div>
            </div>
            <div className="flex justify-between font-semibold space-x-2">
              <div>Marketplace Fee (Inc GST)</div>
              <div>₹0.00</div>
            </div>
            <div className="flex justify-between space-x-2">
              <div>Meesho Commission</div>
              <div>₹0.00</div>
            </div> 
            <div className="flex justify-between space-x-2">
              <div>Waas Fee</div>
              <div>₹0.00</div>
            </div>
            <div className="flex justify-between space-x-2">
              <div>Shipping Charge</div>
              <div>₹0.00</div>
            </div>
            <div className="flex justify-between space-x-2">
              <div>Return Shipping Charge</div>
              <div>-₹165</div>
            </div>
            <div className="flex justify-between font-semibold space-x-2">
              <div>Net Settlement (Incl.GST)</div>
              <div>₹0.00</div>
            </div>
            <div className="flex justify-between space-x-2">
              <div>GST Input Credits</div>
              <div>₹25.17</div>
            </div>
            <div className="flex justify-between font-semibold space-x-2">
              <div>Bank Settlement</div>
              <div>-₹165</div>
            </div>
          </div>
        </div>
        {/* </div> */}
        <div>
          <h4 className="font-semibold mb-2">Payment Status</h4>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Badge>●</Badge>
              <p>Ordered 7 Mar, 24</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge>●</Badge>
              <p>Shipped 8 Mar, 24 (₹469.88)</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge>●</Badge>
              <p>Delivered 9 Mar, 24</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge>●</Badge>
              <p>Returned 14 Mar, 24 (₹469.88)</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge>●</Badge>
              <p>Return Shipping Fee 14 Mar, 24 (-₹165)</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge>●</Badge>
              <p>Recovery Pending 1 Apr, 24 (-₹165)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
        </>
    )
}