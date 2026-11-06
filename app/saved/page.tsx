import type { Metadata } from "next";
import SavedList from "../components/saved/savedList";

export const metadata: Metadata = {
  title: "Saved reviews",
  robots: { index: false },
};

export default function Page() {
  return <SavedList />;
}