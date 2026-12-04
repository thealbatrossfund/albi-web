export const CONTACT_EMAIL = 'contact@albatross.fund'
export const CONTACT_URL = 'https://albatross.fund/contact'

export const CONTACT_PAGE_COPY = {
  project: 'ALBi',
  organization: 'Albatross Fund',
  developer: 'WATO Games',
}

export function isContactPath(pathname) {
  return pathname === '/contact' || pathname === '/contact/'
}
