import { test, expect } from '@playwright/test'

test.describe('Site', () => {
  test('a página inicial leva aos projetos', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveTitle(/Guilherme Mitter/)
    await expect(page.getByRole('link', { name: /Ver meus projetos/ })).toHaveAttribute(
      'href',
      '/projetos',
    )
  })

  test('mostra o catálogo de projetos e o portfólio do recrutador', async ({ page }) => {
    await page.goto('http://localhost:3000/projetos')
    await expect(page.getByRole('navigation', { name: 'Filtrar projetos' })).toBeVisible()

    await page.goto('http://localhost:3000/portfolio')

    await expect(page.getByRole('navigation', { name: 'Filtrar projetos' })).toBeVisible()
  })
})
