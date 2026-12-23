import Listing from "@/components/Listing";
import { meta } from "@/lib/seo";

export const metadata = meta("Personal Finance Blog", "All our personal finance guides, newest first.", "/blog");

export default function Blog() {
  return <Listing page={1} />;
}
