import { CategoryPage } from "../components/category/categoryPage";
import { DENTAL } from "../lib/category-pages";

export default function HealthPage() {
  return <CategoryPage data={DENTAL} />;
}