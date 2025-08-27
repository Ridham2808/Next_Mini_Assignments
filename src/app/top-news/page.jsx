import { Container, Typography } from "@mui/material";
import StoryCard from "../../components/StoryCard";

export const revalidate = 600;

async function getTopNews() {
  const res = await fetch("https://hn.algolia.com/api/v1/search?tags=story&hitsPerPage=10");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export default async function TopNews() {
  const data = await getTopNews();

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Top 10 News</Typography>
      {data.hits.map((story) => (
        <StoryCard key={story.objectID} story={story} />
      ))}
    </Container>
  );
}
