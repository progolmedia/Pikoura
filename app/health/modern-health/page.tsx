import { ReviewPage } from "../../components/review/reviewPage";
import { MODERN_HEALTH } from "../../lib/reviews";

export default function Page() {
  return <ReviewPage data={MODERN_HEALTH} />;
}