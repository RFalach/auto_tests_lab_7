import { test, expect, Page } from '@playwright/test';

test.describe('Вкладки та фрейми', () => {

    test('відкриття посилання в новій вкладці', { tag: '@smoke' }, async ({ page, context }) => {
        let newPage: Page;

        await test.step('Відкрити сторінку з посиланням', async () => {
            await page.goto('/windows');
        });

        await test.step('Клікнути по посиланню, що відкриває нову вкладку', async () => {
            const pagePromise = context.waitForEvent('page');
            await page.getByRole('link', { name: 'Click Here' }).click();
            newPage = await pagePromise;
            await newPage.waitForLoadState();
        });

        await test.step('Перевірити вміст нової та початкової вкладок', async () => {
            await expect(newPage.locator('h3')).toHaveText('New Window');
            await expect(page.locator('h3')).toHaveText('Opening a new window');
            await newPage.close();
        });
    });

    test('введення тексту у вбудованому редакторі', async ({ page }) => {
        await test.step('Відкрити сторінку з редактором', async () => {
            await page.goto('/iframe');
        });

        await test.step('Ввести текст у редактор', async () => {
            const editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
            await editor.click();
            await page.keyboard.press('Control+A');
            await page.keyboard.type('Текст, уведений автотестом');
        });

        await test.step('Перевірити введений текст', async () => {
            const editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
            await expect(editor).toContainText('Текст, уведений автотестом');
        });
    });
});
