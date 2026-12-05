import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { CONTACT_PAGE_COPY, isContactPath } from './contact.js'

const sourceDirectory = path.dirname(fileURLToPath(import.meta.url))

test('exposes the stable URL and verified publisher contact details', () => {
  assert.equal(isContactPath('/contact'), true)
  assert.equal(isContactPath('/contact/'), true)
  assert.equal(isContactPath('/'), false)
  assert.equal(CONTACT_PAGE_COPY.publisher, 'The Albatross Fund')
  assert.equal(CONTACT_PAGE_COPY.project, 'ALBi')
})

test('keeps the contact page focused on publisher and project identity', async () => {
  const [appSource, workerSource] = await Promise.all([
    fs.readFile(path.join(sourceDirectory, 'App.jsx'), 'utf8'),
    fs.readFile(path.join(sourceDirectory, 'worker.js'), 'utf8'),
  ])
  const pageSources = `${appSource}\n${workerSource}`

  assert.match(pageSources, /Publisher/)
  assert.match(pageSources, /The Albatross Fund/)
  assert.doesNotMatch(pageSources, /This page is public and does not require an account/)
  assert.doesNotMatch(pageSources, /contact@albatross\.fund/)
  assert.doesNotMatch(pageSources, /Return to ALBi/)
  assert.doesNotMatch(pageSources, /Official contact URL/)
  assert.doesNotMatch(pageSources, /CONTACT_EMAIL|CONTACT_URL|organization/)
})
