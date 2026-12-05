import assert from 'node:assert/strict'
import test from 'node:test'
import {
  CONTACT_EMAIL,
  CONTACT_PAGE_COPY,
  CONTACT_URL,
  isContactPath,
} from './contact.js'

test('exposes the stable URL and verified publisher contact details', () => {
  assert.equal(isContactPath('/contact'), true)
  assert.equal(isContactPath('/contact/'), true)
  assert.equal(isContactPath('/'), false)
  assert.equal(CONTACT_URL, 'https://albatross.fund/contact')
  assert.equal(CONTACT_EMAIL, 'contact@albatross.fund')
  assert.equal(CONTACT_PAGE_COPY.publisher, 'The Albatross Fund')
  assert.equal(CONTACT_PAGE_COPY.project, 'ALBi')
})
