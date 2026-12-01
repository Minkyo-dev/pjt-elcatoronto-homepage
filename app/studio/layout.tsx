import type {ReactNode} from 'react';

// Root layout for the embedded Sanity Studio. Kept separate from app/[locale]/layout.tsx
// so the site's globals.css, fonts, and providers never load inside the Studio.
export default function StudioLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en">
      <body style={{margin: 0}}>{children}</body>
    </html>
  );
}
