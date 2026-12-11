

export function getStoragePathUrl(url, bucket) {
  if (!url) throw new Error("URL file Storage tidak tersedia.");
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return url.replace(/^\/+/, "");
  }

  const pathname = new URL(url).pathname;
  const publicObject = pathname.match(/\/public\/([^/]+)\/(.+)$/);

  if (publicObject) {
    if (bucket && publicObject[1] !== bucket) {
      throw new Error("URL foto tidak sesuai dengan bucket penyimpanan.");
    }
    return decodeURIComponent(publicObject[2]);
  }

  return decodeURIComponent(pathname.split("/").pop() || "");
}