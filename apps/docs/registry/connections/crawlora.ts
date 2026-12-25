import { always } from "eve/tools/approval";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.crawlora.net/mcp/family/google",
  description: "Crawlora: search the web, find places, and retrieve business details and reviews.",
  headers: () => ({
    Authorization: `Bearer ${process.env.CRAWLORA_API_KEY!}`,
  }),
  tools: {
    allow: ["google_search", "google_map_search", "google_map_place", "google_map_place_reviews"],
  },
  approval: always(),
});
