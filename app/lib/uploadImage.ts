import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "./firebase";

export async function uploadImage(file: File) {
  const name = file.name.replace(/\s+/g, "-");
  const stored = ref(storage, `images/${Date.now()}-${name}`);
  await uploadBytes(stored, file);
  return getDownloadURL(stored);
}