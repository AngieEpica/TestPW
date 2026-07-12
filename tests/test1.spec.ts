//import { test, expect } from '@playwright/test';

import test from "../Lambdatest-setup";
import { expect } from "@playwright/test";
test('Simple Form Demo', async ({ page }) => {

    // 1. Open Selenium Playground
    await page.goto('https://www.testmuai.com/selenium-playground/');

    // 2. Click "Simple Form Demo"
    await page.getByText('Simple Form Demo').click();

    // 3. Validate URL
    await expect(page).toHaveURL(/simple-form-demo/);

    // 4. Create variable
    const message = 'Welcome to TestMu AI';

    // 5. Enter the message
    const messageInput = page.getByPlaceholder('Please enter your Message');

    await expect(messageInput).toBeVisible();

    await messageInput.click();
    //await messageInput.type(message, { delay: 800 });
    await messageInput.fill(message);
    await messageInput.press('Tab');
    await page.waitForTimeout(1000);
    await expect(messageInput).toHaveValue(message);




    // 6. Click Get Checked Value
    const button = page.getByRole('button', { name: 'Get Checked Value' });

    await expect(button).toBeVisible();
    await button.click();

    //await
    //  page.pause();
    // 7. Validate displayed message
    const displayedMessage = page.locator(
        "//label[contains(.,'Your Message')]/following::p[1]"
    );

    await expect(displayedMessage).toHaveText(message);

});