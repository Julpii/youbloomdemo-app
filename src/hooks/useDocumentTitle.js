import { useEffect } from 'react'

const SITE_NAME = 'youbloom'

// Gives each page its own browser tab / history title, e.g. "Ervin Howell | youbloom".
// Screen readers announce it on page load, and it tells tabs and bookmarks apart.
export function useDocumentTitle(pageTitle) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ${SITE_NAME}` : SITE_NAME
  }, [pageTitle])
}
