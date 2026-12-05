export const CONTACT_PAGE_COPY = {
  project: 'ALBi',
  publisher: 'The Albatross Fund',
}

export function isContactPath(pathname) {
  return pathname === '/contact' || pathname === '/contact/'
}
