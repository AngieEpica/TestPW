//import { test, expect } from '@playwright/test';

import test from "../Lambdatest-setup";
import { expect } from "@playwright/test";

test('Drag & Drop Sliders', async ({ page }) => {

    // Open Selenium Playground
    await page.goto('https://www.testmuai.com/selenium-playground/');

    // Click "Drag & Drop Sliders"
    await page.getByText('Drag & Drop Sliders').click();

    // Validate URL
    await expect(page).toHaveURL(/drag-drop-range-sliders-demo/);

    // Slider
    const slider = page.locator("//input[@value='15']");

    await expect(slider).toBeVisible();

    // Obtener la posición del slider
    const box = await slider.boundingBox();

    if (!box) {
        throw new Error('Slider not found');
    }

    // Arrastrar
    await page.mouse.move(
        box.x + box.width / 2,
        box.y + box.height / 2
    );

    await page.mouse.down();

    await page.mouse.move(
        box.x + box.width / 2 + 235,
        box.y + box.height / 2,
        { steps: 20 }
    );

    await page.mouse.up();

    // Validar
    await expect(page.locator('#rangeSuccess')).toHaveText('95');

});