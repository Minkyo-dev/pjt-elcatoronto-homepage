import {notFound} from 'next/navigation';

// This route only ever renders the 404 page, so there is no navigation to validate. Without this, every
// unknown path in dev (e.g. Chrome DevTools' /.well-known/appspecific/com.chrome.devtools.json) logs
// "Could not validate `instant` because an error prevented the target segment from rendering".
export const instant = false;

// Unknown paths under a valid locale render the localized 404 page.
export default function CatchAllPage() {
  notFound();
}
