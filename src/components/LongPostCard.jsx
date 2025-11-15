import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
} from "@mui/material";
import { Link } from "react-router-dom";

import BookmarkIcon from "@mui/icons-material/Bookmark";
import ActionsArea from "./ActionsArea";
import useAppContext from "../hooks/useAppContext";

const LongPostCard = ({ ...rest }) => {
  const { likedPosts, setLikedPosts } = useAppContext();
  const isOnSavedList =
    likedPosts.findIndex((post) => post.id === rest.id) !== -1;
  function addToSaved() {
    if (isOnSavedList) {
      setLikedPosts(likedPosts.filter((post) => post.id !== rest.id));
    } else {
      setLikedPosts([...likedPosts, { ...rest, isSaved: true }]);
    }
  }
  return (
    <Card
      component={Link}
      to={`/detail/${rest.id}`}
      sx={{
        textDecoration: "none",
        color: "inherit",
        paddingBottom: "20px",
        maxWidth: "25%",
      }}
    >
      <IconButton
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          addToSaved();
        }}
        sx={{
          position: "absolute",
          color: `${!isOnSavedList ? "white" : "rgba(201, 61, 61, 1)"}`,
          backgroundColor: "#cec2c27f",
          marginTop: "10px",
          marginLeft: "10px",
          "&:hover": {
            color: "rgba(201, 61, 61, 1)",
          },
        }}
      >
        <BookmarkIcon />
      </IconButton>

      <CardMedia
        component="img"
        height="180"
        image={`https://picsum.photos/seed/${rest.id}/300/200`}
      ></CardMedia>
      <CardContent sx={{ paddingInline: "5px", height: "180px" }}>
        <Typography variant="h6">{rest.title}</Typography>
        <Typography variant="body2" color="grey.700">
          {rest.body.split(" ").slice(0, 30).join(" ")}...
        </Typography>
      </CardContent>
      <ActionsArea {...rest} />
    </Card>
  );
};

export default LongPostCard;
