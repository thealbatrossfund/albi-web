import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  CONTACT_EMAIL,
  CONTACT_PAGE_COPY,
  CONTACT_URL,
  isContactPath,
} from './contact.js'

const sourceDirectory = path.dirname(fileURLToPath(import.meta.url))

test('exposes the stable URL and verified publisher contact details', () => {
  assert.equal(isContactPath('/contact'), true)
  assert.equal(isContactPath('/contact/'), true)
  assert.equal(isContactPath('/'), false)
  assert.equal(CONTACT_URL, 'https://albatross.fund/contact')
  assert.equal(CONTACT_EMAIL, 'contact@albatross.fund')
  assert.equal(CONTACT_PAGE_COPY.publisher, 'The Albatross Fund')
  assert.equal(CONTACT_PAGE_COPY.project, 'ALBI|')
})

test('removes the two requested contact action sections', async () => {
  const [appSource, workerSource] = await Promise.all([
    fs.readFile(path.join(sourceDirectory, 'App.jsx'), 'utf8'),
    fs.readFile(path.join(sourceDirectory, 'worker.js'), 'utf8'),
  ])
  const pageSources = `${appSource}\n${workerSource}`

  assert.doesNotMatch(pageSources, /Return to ALBi/)
  assert.doesNotMatch(pageSources, /Email \$\{CONTACT_EMAIL\}/)
  assert.doesNotMatch(pageSources, /Official contact URL/)
  assert.doesNotMatch(pageSources, /This page is public and does not require an account/)
})
