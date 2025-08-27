import { Container, Typography, Box } from "@mui/material";
import StoryCard from "../../../components/StoryCard";

export const dynamic = "force-dynamic";

async function getStory(id) {
  const res = await fetch(`https://hn.algolia.com/api/v1/items/${id}`);
  if (!res.ok) return null;
  return res.json();
}

export default async function StoryPage({ params }) {
  const story = await getStory(params.id);

  if (!story) {
    return (
      <Container sx={{ py: 4 }}>
        <Typography variant="h5">Story not found.</Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      <StoryCard story={story} showDetailsLink={false} />

      <Box sx={{ mt: 3 }}>
        <Typography variant="h6">Top Comments</Typography>
        {story.children.slice(0, 3).map((c) => (
          <Typography key={c.id} sx={{ my: 1 }}>
            {c.text ? c.text.replace(/<[^>]+>/g, "") : "No text"}
          </Typography>
        ))}
      </Box>
    </Container>
  );
}
