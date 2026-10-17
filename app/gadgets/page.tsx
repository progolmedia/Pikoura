import { CategoryPage } from "../components/category/categoryPage";
import { GADGETS } from "../lib/category-pages";

export default function Page() {
  return <CategoryPage data={GADGETS} />;
}