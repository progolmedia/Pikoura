import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "./firebase";

export async function uploadVideo(file: File) {
  const name = file.name.replace(/\s+/g, "-");
  const stored = ref(storage, `videos/${Date.now()}-${name}`);
  await uploadBytes(stored, file);
  return getDownloadURL(stored);
}