// YourComponent.tsx
import React, { useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import style from './style.module.css';

const YourComponent: React.FC = () => {
  const [selectedCriteria, setSelectedCriteria] = useState<number | null>(null);
  const [other, setOther] = useState<{ path: string }>({ path: '' });
  const [drawerOpen, setDrawerOpen] = useState(true);

  const setCriteria = (criteria: number) => {
    setSelectedCriteria(criteria);
    setDrawerOpen(false);
  };

  const handleApplyFilter = () => {
    // Implement your logic for applying filters
  };

  const renderCriteriaList = () => {
    return (
      <List>
        <ListItem button onClick={() => setCriteria(1)}>
          <ListItemText primary="Category" />
        </ListItem>
        <ListItem button onClick={() => setCriteria(2)}>
          <ListItemText primary="Brand" />
        </ListItem>
        <ListItem button onClick={() => setCriteria(3)}>
          <ListItemText primary="Size" />
        </ListItem>
        <ListItem button onClick={() => setCriteria(4)}>
          <ListItemText primary="Color" />
        </ListItem>
        <ListItem button onClick={() => setCriteria(5)}>
          <ListItemText primary="Price" />
        </ListItem>
        <ListItem button onClick={() => setCriteria(6)}>
          <ListItemText primary="Discount" />
        </ListItem>
        <ListItem button onClick={() => setCriteria(7)}>
          <ListItemText primary="Sort" />
        </ListItem>
        {/* Add other items based on your criteria */}
      </List>
    );
  };

  return (
    <div>
      <Container>
        <Grid container spacing={1}>
          <Grid item xs={4}>
            <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
              {renderCriteriaList()}
            </Drawer>
          </Grid>
          <Grid item xs={8}>
            {selectedCriteria === 1 && (
              <Card className={style.customCard}>
                <CardContent>
                  <Typography variant="h5">Select Category</Typography>
                  <TextField
                    type="text"
                    value={other.path}
                    onChange={(event) => setOther({ path: event.target.value })}
                    label="Category"
                  />
                </CardContent>
              </Card>
            )}

            {/* Add other content sections based on other criteria */}
          </Grid>
        </Grid>

        <Grid container justifyContent="flex-end">
          <Button className={style.filterButton} variant="contained" color="secondary" onClick={handleApplyFilter}>
            Apply filter
          </Button>
        </Grid>
      </Container>
    </div>
  );
};

export default YourComponent;
