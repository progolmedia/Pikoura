import { CategoryPage } from "../components/category/categoryPage";
import { MEAL_DELIVERY } from "../lib/category-pages";

export default function HealthPage() {
  return <CategoryPage data={MEAL_DELIVERY} />;
}