  import { Avatar, Badge, Button, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";

export default function ManageProductCardWeb() {
  return (
    <div className="container my-8 p-4">
      <h1 className="text-2xl font-semibold mb-6">Manage Product</h1>
      <div className="overflow-x-auto">
        <Table>
          <TableHead style={{backgroundColor:'#F8F8F8', marginBottom:'10px', font:'font-semibold'}}>
            <TableRow >
              <TableCell>Style No</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Brand Name</TableCell>
              <TableCell>Sizes</TableCell>
              <TableCell>QTY</TableCell>
              <TableCell>Colors</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody style={{border:' 1px solid lightgray',borderRadius:'10px',}}>
            <TableRow>
              <TableCell>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    {/* <AvatarImage alt="Product Image" src="/placeholder.svg?height=40&width=40" /> */}
                  </Avatar>
                  <div>
                    <div className="font-medium">Style no #4844458</div>
                    <div className="text-sm text-gray-500">Black Mat With Boosted Sound</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>Black Mat With Boosted Sound</TableCell>
              <TableCell>Krockers</TableCell>
              <TableCell>8</TableCell>
              <TableCell>14</TableCell>
              <TableCell>5</TableCell>
              <TableCell>
                <Badge>Promote</Badge>
                <span className="ml-2">Active</span>
              </TableCell>
              <TableCell>
                <Button>Edit</Button>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    {/* <AvatarImage alt="Product Image" src="/placeholder.svg?height=40&width=40" /> */}
                  </Avatar>
                  <div>
                    <div className="font-medium">Style no #4844458</div>
                    <div className="text-sm text-gray-500">Black Mat With Boosted Sound</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>Black Mat With Boosted Sound</TableCell>
              <TableCell>Krockers</TableCell>
              <TableCell>12</TableCell>
              <TableCell>20</TableCell>
              <TableCell>3</TableCell>
              <TableCell>
                <Badge>Unpromote</Badge>
                <span className="ml-2">--------</span>
              </TableCell>
              <TableCell>
                <Button >Edit</Button>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    {/* <AvatarImage alt="Product Image" src="/placeholder.svg?height=40&width=40" /> */}
                  </Avatar>
                  <div>
                    <div className="font-medium">Style no #4844458</div>
                    <div className="text-sm text-gray-500">Black Mat With Boosted Sound</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>Black Mat With Boosted Sound</TableCell>
              <TableCell>Krockers</TableCell>
              <TableCell>25</TableCell>
              <TableCell>24</TableCell>
              <TableCell>10</TableCell>
              <TableCell>
                <span className="mr-2">--------</span>
                <Badge >Deactive</Badge>
              </TableCell>
              <TableCell>
                <Button >Edit</Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

