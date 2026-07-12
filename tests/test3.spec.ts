//import { test, expect } from '@playwright/test';
import test from "../Lambdatest-setup";
import { expect } from "@playwright/test";
test('Input Form Submit', async ({ page }) => {

    // 1. Open page and click "Input Form Submit"
    await page.goto('https://www.testmuai.com/selenium-playground/');

    await page.getByText('Input Form Submit').click();

    // Validate URL (opcional, pero recomendable)
    await expect(page).toHaveURL(/input-form-demo/);

    // 2. Click Submit without filling the form
    const submitButton = page.locator("//form[@id='seleniumform']//button[@type='submit']");

    await submitButton.click();

    // 3. Assert required field validation
    const nameField = page.locator('#name');

    const validationMessage = await nameField.evaluate(
        (el: HTMLInputElement) => el.validationMessage
    );

    expect(
        validationMessage.includes('Please fill out this field.') ||
        validationMessage.includes('Rellene este campo')||
        validationMessage.includes('Completa este campo')
    ).toBeTruthy();

    // 4. Fill the form
    await page.locator('#name').fill('Angeles');
    await page.locator('#inputEmail4').fill('pruebasTest@gmail.com');
    await page.locator('#inputPassword4').fill('PruebaLamba123');
    await page.locator('#company').fill('TestMUAi');
    await page.locator('#websitename').fill('www.TESTMUAI.com');

    // 5. Select Country
    await page.locator('select').selectOption({ label: 'United States' });

    await page.locator('#inputCity').fill('Torreon');
    await page.locator('#inputAddress1').fill('Calle B');
    await page.locator('#inputAddress2').fill('Calle C');
    await page.locator('#inputState').fill('State');
    await page.locator('#inputZip').fill('28012');

    // 6. Submit
    await submitButton.click();

    // 7. Validate success message
    await expect(
        page.getByText('Thanks for contacting us, we will get back to you shortly.')
    ).toBeVisible();

});