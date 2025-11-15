import { Box, Button, Stack, Typography, IconButton } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useTranslation } from "react-i18next";

import Loader from "../components/Loader";
import ActionsArea from "../components/ActionsArea";
import HorizontalCard from "../components/HorizontalCard";
import useAppContext from "../hooks/useAppContext";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import BookmarkIcon from "@mui/icons-material/Bookmark";

const PostDetail = () => {
  const { postId } = useParams();
  const { data, error, loading } = useFetch(
    `https://dummyjson.com/posts/${postId}`
  );
  const { data: fullData } = useFetch("https://dummyjson.com/posts");

  const navigate = useNavigate();
  const { t } = useTranslation();
  const { likedPosts, setLikedPosts } = useAppContext();

  if (error) return <p>{error}</p>;
  if (loading || !data || !fullData.posts) return <Loader />;

  const isOnSavedList =
    likedPosts.findIndex((post) => post.id === data.id) !== -1;
  function addToSaved() {
    if (isOnSavedList) {
      setLikedPosts(likedPosts.filter((post) => post.id !== data.id));
    } else {
      setLikedPosts([...likedPosts, { ...data, isSaved: true }]);
    }
  }

  return (
    <>
      <Box
        className="container"
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <main style={{ width: "70%" }}>
          <Button
            startIcon={<ArrowBackIcon />}
            variant="contained"
            sx={{ marginBlock: "20px" }}
            onClick={() => navigate(-1)}
          >
            {t("common.back")}
          </Button>
          <Stack direction="row" alignItems="center" spacing="10px">
            {data?.tags?.map((tag) => (
              <Typography key={tag} sx={{ color: "grey" }}>
                #{tag}
              </Typography>
            ))}
          </Stack>
          <Typography variant="h2" sx={{ marginBlock: "20px" }}>
            {data.title}
          </Typography>
          <img
            src={`https://picsum.photos/seed/${data.id}/300/200`}
            alt=""
            style={{ width: "100%", height: "400px", objectFit: "cover" }}
          />
          <Typography variant="body1" sx={{ marginBlock: "20px" }}>
            {data.body}
          </Typography>
          <Stack direction="row" spacing="20px">
            <ActionsArea {...data} />
            <IconButton
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addToSaved();
              }}
              sx={{
                color: `${!isOnSavedList ? "white" : "rgba(201, 61, 61, 1)"}`,
                backgroundColor: "#cec2c27f",

                "&:hover": {
                  color: "rgba(201, 61, 61, 1)",
                },
              }}
            >
              <BookmarkIcon />
            </IconButton>
          </Stack>
        </main>

        <aside style={{ width: "30%" }}>
          {fullData?.posts
            .filter((post) => post.id !== data.id)
            .slice(0, 5)
            .map((post) => (
              <HorizontalCard key={post.id} {...post} />
            ))}
        </aside>
      </Box>
    </>
  );
};

export default PostDetail;
