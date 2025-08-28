/**
 * Extracts a YouTube video ID from a given URL.
 * Supports standard, shortened, shorts, and embed URLs.
 * @param url The YouTube URL.
 * @returns The 11-character video ID, or null if no valid ID is found.
 */
export function extractYouTubeID(url: string): string | null {
  if (!url) {
    return null;
  }

  const regExp =
    /^.*(?:(?:youtu\.be\/|v\/|vi\/|u\/\w\/|embed\/|shorts\/|live\/)|(?:(?:watch)?\?v(?:i)?=|\&v(?:i)?=))([^#\&\?]*).*/;

  const match = url.match(regExp);

  if (match && match[1] && match[1].length === 11) {
    return match[1];
  }

  return null;
}
