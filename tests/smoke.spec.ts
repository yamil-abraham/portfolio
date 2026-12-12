import { expect, test } from '@playwright/test'

test('home page renders every section without errors', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    // Failed requests are checked below, where the URL is known.
    if (m.type() === 'error' && !m.text().startsWith('Failed to load resource'))
      errors.push(m.text())
  })
  page.on('response', (r) => {
    // Vercel Analytics scripts only exist on Vercel, so they 404 locally.
    if (r.status() >= 400 && !r.url().includes('/_vercel/')) errors.push(`${r.status()} ${r.url()}`)
  })

  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Yamil Abraham')
  for (const id of ['ask', 'about', 'experience', 'projects', 'skills', 'contact']) {
    await expect(page.locator(`#${id}`)).toBeAttached()
  }
  await expect(page.getByRole('link', { name: /download cv/i })).toHaveAttribute('href', '/resume')
  expect(errors).toEqual([])
})

test('experience entries expand and collapse', async ({ page }) => {
  await page.goto('/')
  const experience = page.locator('#experience')
  const fulcrum = experience.getByRole('button', { name: /Fulcrum Digital/ })
  await expect(fulcrum).toHaveAttribute('aria-expanded', 'true')

  const webee = experience.getByRole('button', { name: /Webee/ })
  await webee.click()
  await expect(webee).toHaveAttribute('aria-expanded', 'true')
  await expect(experience.getByText(/piglet crushing events/)).toBeVisible()
  await expect(fulcrum).toHaveAttribute('aria-expanded', 'false')
})

test('project filters show the matching projects', async ({ page }) => {
  await page.goto('/')
  const projects = page.locator('#projects')
  await expect(projects.getByRole('heading', { name: 'RankAbove.ai' })).toBeVisible()

  await projects.getByRole('button', { name: 'IoT & Edge' }).click()
  await expect(projects.getByRole('heading', { name: /CNC machine monitoring/ })).toBeVisible()
  await expect(projects.getByRole('heading', { name: 'RankAbove.ai' })).toHaveCount(0)
})

test('chat shows the offline message when no model is configured', async ({ page }) => {
  await page.goto('/')
  const ask = page.locator('#ask')
  await ask.getByRole('list', { name: 'Suggested questions' }).getByRole('button').first().click()
  await expect(ask.getByText(/taking a short break/)).toBeVisible()
})

test('chat API answers 503 when no model is configured', async ({ request }) => {
  const res = await request.post('/api/chat', {
    data: { messages: [{ role: 'user', content: 'hi' }] },
  })
  expect(res.status()).toBe(503)
})

test('contact API validates input', async ({ request }) => {
  const res = await request.post('/api/contact', {
    data: { name: '', email: 'not-an-email', message: 'hi' },
  })
  expect(res.status()).toBe(400)
})

test('/resume redirects to the CV', async ({ request }) => {
  const res = await request.get('/resume', { maxRedirects: 0 })
  expect(res.status()).toBe(307)
  expect(res.headers().location).toContain('drive.google.com')
})

test('tapping a sticker shows a speech bubble', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Phone sticker/ }).click()
  await expect(page.getByRole('link', { name: 'Send me a message' })).toBeVisible()
})

test('chat answers show sources, project cards and follow-ups', async ({ page }) => {
  // A canned stream, so the test never calls the model.
  await page.route('/api/chat', (route) =>
    route.fulfill({
      contentType: 'text/plain; charset=utf-8',
      body:
        'He led RankAbove.ai at Fulcrum Digital.\n\n' +
        '<<<META {"sources": ["project:rankabove", "experience:fulcrum", "project:not-real"], ' +
        '"followups": ["Which LLMs has he used?", "<b>bad</b> but cleaned up"]}>>>',
    }),
  )
  await page.goto('/')
  const ask = page.locator('#ask')
  await ask.getByLabel('Your question').fill('What does he do?')
  await ask.getByRole('button', { name: 'Ask' }).click()

  await expect(ask.getByText('He led RankAbove.ai at Fulcrum Digital.')).toBeVisible()
  await expect(ask.getByText('<<<META')).toHaveCount(0)
  await expect(ask.getByRole('link', { name: 'Experience · Fulcrum Digital' })).toBeVisible()
  await expect(ask.getByRole('link', { name: /RankAbove\.ai/ }).first()).toBeVisible()
  await expect(ask.getByText('not-real')).toHaveCount(0)
  const followups = ask.getByRole('list', { name: 'Follow-up questions' })
  await expect(followups.getByRole('button', { name: 'Which LLMs has he used?' })).toBeVisible()
  await expect(followups.getByRole('button', { name: 'bbad/b but cleaned up' })).toBeVisible()
})

test('the command palette jumps to sections and asks the assistant', async ({ page }) => {
  await page.route('/api/chat', (route) =>
    route.fulfill({
      contentType: 'text/plain',
      body: 'Yes, he has used Azure.\n<<<META {"sources": [], "followups": []}>>>',
    }),
  )
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.keyboard.press('Control+k')
  const palette = page.getByRole('dialog', { name: 'Command palette' })
  await expect(palette).toBeVisible()
  await palette.getByRole('combobox').fill('proj')
  await page.keyboard.press('Enter')
  await expect(palette).toBeHidden()
  await expect(page).toHaveURL(/#projects$/)

  await page.keyboard.press('Control+k')
  await palette.getByRole('combobox').fill('Has he used Azure?')
  await expect(palette.getByRole('option', { name: /Ask the assistant/ })).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page.locator('#ask').getByText('Yes, he has used Azure.')).toBeVisible()
})

test('the Konami code unlocks the easter egg', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  for (const key of [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a',
  ]) {
    await page.keyboard.press(key)
  }
  await expect(page.getByText('Achievement unlocked')).toBeVisible()
})

test('a project card opens its case study', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/', { waitUntil: 'networkidle' })
  await page
    .locator('#projects')
    .getByRole('link', { name: /read the case study/i })
    .first()
    .click()
  await expect(page).toHaveURL(/\/projects\/rankabove$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('RankAbove.ai')
  for (const title of ['The problem', 'Architecture', 'Key decisions', 'My role', 'Results']) {
    await expect(page.getByRole('heading', { level: 2, name: title })).toBeVisible()
  }
  await page.getByRole('link', { name: /all projects/i }).click()
  await expect(page).toHaveURL(/\/#projects$/)
  expect(errors).toEqual([])
})

test('unknown case studies show the not-found page', async ({ request }) => {
  // The route streams, so the first visit may answer 200 before notFound()
  // runs; Next.js then marks the page noindex. Later visits answer 404.
  const res = await request.get('/projects/does-not-exist')
  const body = await res.text()
  expect([200, 404]).toContain(res.status())
  expect(body).toContain('This page could not be found')
  expect(body).toContain('noindex')
})
