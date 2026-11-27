import { test, expect } from '@playwright/test';

test.describe('Контекстне меню', () => {

    test.beforeEach(async ({ page }) => {
	await page.goto('/context_menu');
    });


    test('правий клік по області викликає alert', async ({ page }) => {
	let dialogMessage = '';
	let dialogType = '';

	page.once('dialog', async (dialog) => {
	    dialogType = dialog.type();
	    dialogMessage = dialog.message();
	    await dialog.accept();
	});

	await page.locator('#hot-spot').click({ button: 'right' });

	expect(dialogType).toBe('alert');
	expect(dialogMessage).toBe('You selected a context menu');
    });


    test('після закриття діалогу сторінка залишається доступною', async ({ page }) => {
	page.once('dialog', (dialog) => dialog.accept());

	await page.locator('#hot-spot').click({ button: 'right' });

	await expect(page).toHaveURL(/\/context_menu$/);
	await expect(page.locator('#hot-spot')).toBeVisible();
    });
});
