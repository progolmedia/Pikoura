import { deleteObject, getDownloadURL, getMetadata, listAll, ref } from "firebase/storage";
import { storage } from "../firebase";
import { uploadImage } from "../uploadImage";
import { uploadVideo } from "../uploadMedia";

export type MediaKind = "image" | "video";

export interface MediaRef {
  path: string;
  name: string;
  kind: MediaKind;
  uploadedAt: number;
}

export interface MediaItem extends MediaRef {
  url: string;
  size: number;
}

const FOLDERS: { folder: string; kind: MediaKind }[] = [
  { folder: "images", kind: "image" },
  { folder: "videos", kind: "video" },
];

/** Quick: file names only, newest first. Links are fetched later, page by page. */
export async function listMediaRefs(kind?: MediaKind): Promise<MediaRef[]> {
  const folders = FOLDERS.filter((f) => !kind || f.kind === kind);
  const lists = await Promise.all(
    folders.map(async ({ folder, kind }) => {
      const res = await listAll(ref(storage, folder));
      return res.items.map((item): MediaRef => {
        // uploads are named "<timestamp>-<original name>"
        const match = /^(\d{10,})-(.*)$/.exec(item.name);
        return {
          path: item.fullPath,
          name: match ? match[2] : item.name,
          kind,
          uploadedAt: match ? Number(match[1]) : 0,
        };
      });
    }),
  );
  return lists.flat().sort((a, b) => b.uploadedAt - a.uploadedAt);
}

export async function loadMedia(r: MediaRef): Promise<MediaItem> {
  const item = ref(storage, r.path);
  const [url, meta] = await Promise.all([getDownloadURL(item), getMetadata(item)]);
  return { ...r, url, size: meta.size };
}

export const deleteMedia = (path: string) => deleteObject(ref(storage, path));

const MB = 1024 * 1024;

export function checkFile(file: File): { kind: MediaKind } | { error: string } {
  if (file.type.startsWith("image/")) {
    return file.size > 5 * MB ? { error: `${file.name} is over 5 MB.` } : { kind: "image" };
  }
  if (file.type === "video/mp4" || file.type === "video/webm") {
    return file.size > 25 * MB ? { error: `${file.name} is over 25 MB.` } : { kind: "video" };
  }
  return { error: `${file.name} isn't a picture, MP4 or WebM file.` };
}

export const uploadFile = (file: File, kind: MediaKind) =>
  kind === "image" ? uploadImage(file) : uploadVideo(file);

export function formatSize(bytes: number) {
  if (bytes < MB) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / MB).toFixed(1)} MB`;
}