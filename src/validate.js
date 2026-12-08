// Check a URL typed by the user. Returns an error message, or "" if it is OK.
export function validateUrl(url) {
  if (url.trim() === "") return "URL cannot be empty.";
  if (url.indexOf(" ") !== -1) return "URL cannot contain spaces.";
  if (url.length > 100) return "URL is too long (max 100 characters).";
  return "";
}
