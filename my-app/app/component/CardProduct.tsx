"use client";
import * as React from "react";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Typography,
} from "@mui/material";

export default function CardProduct() {
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  return (
    <div className="ml-10">
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image="https://res.cloudinary.com/dcyw3lid7/image/upload/v1709392482/2_lnq1hs.jpg"
          title="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            TYESO
          </Typography>
          <Typography variant="body2" color="text.secondary">
            แก้วน้ำสแตนเลส เก็บความร้อน ความเย็น TYESO ขนาด 600 ml
          </Typography>
        </CardContent>
        <CardActions>
          <Button variant="outlined" onClick={handleClickOpen}>
            ดูรายละเอียด..
          </Button>
          <Dialog
            open={open}
            onClose={handleClose}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle id="alert-dialog-title">{"TYESO"}</DialogTitle>
            <DialogContent>
              <CardMedia
                sx={{ height: 140 }}
                image="https://res.cloudinary.com/dcyw3lid7/image/upload/v1709392482/2_lnq1hs.jpg"
                title="green iguana"
              />
              <DialogContentText id="alert-dialog-description">
                แก้วน้ำสแตนเลส เก็บความร้อน ความเย็น TYESO ขนาด 600 ml ราคา ฿
                1,200.00
              </DialogContentText>
            </DialogContent>
            <DialogActions>

            </DialogActions>
          </Dialog>

          <Button size="small" variant="outlined">Learn More</Button>
        </CardActions>
      </Card>
    </div>
  );
}
