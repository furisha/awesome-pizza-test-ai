// spec: tests/awesome-pizza.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Page Load and Menu Display', () => {
  test('Page loads with correct title and all sections visible', async ({ page }) => {
    // 1. Navigate to http://localhost:3000/ in a fresh browser tab
    await page.goto('http://localhost:3000/');

    // expect: The page title is 'Awesome Pizza - Order Online'
    await expect(page).toHaveTitle('Awesome Pizza - Order Online');

    // expect: The header shows the 'Awesome Pizza' heading with a pizza emoji
    await expect(page.getByRole('heading', { name: '🍕 Awesome Pizza' })).toBeVisible();

    // expect: The subtitle 'Delicious pizzas delivered to your door!' is displayed
    await expect(page.getByText('Delicious pizzas delivered to your door!')).toBeVisible();

    // expect: A 'Toggle dark theme' button showing the moon emoji (🌙) is visible in the header
    const themeToggleButton = page.getByRole('button', { name: 'Toggle dark theme' });
    await expect(themeToggleButton).toBeVisible();
    await expect(themeToggleButton).toContainText('🌙');

    // 2. Observe the 'Today's Menu' section
    // expect: The 'Today's Menu' heading is displayed
    await expect(page.getByRole('heading', { name: "Today's Menu" })).toBeVisible();

    // expect: Exactly 5 pizza cards are visible: Margherita Pizza, Pepperoni Pizza, Quattro Stagioni, Vegetarian Delight, BBQ Chicken Pizza
    await expect(page.getByRole('heading', { name: 'Margherita Pizza' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Pepperoni Pizza' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Quattro Stagioni' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Vegetarian Delight' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'BBQ Chicken Pizza' })).toBeVisible();
    await expect(page.getByRole('img')).toHaveCount(5);

    // expect: Each pizza card shows a pizza image, name heading, and description text
    await expect(page.getByText('Classic pizza with fresh tomatoes, mozzarella cheese, and basil')).toBeVisible();
    await expect(page.getByText('Traditional pizza topped with pepperoni and mozzarella cheese')).toBeVisible();
    await expect(page.getByText('Four seasons pizza with artichokes, ham, mushrooms, and olives')).toBeVisible();
    await expect(page.getByText('Fresh vegetables including bell peppers, onions, mushrooms, and tomatoes')).toBeVisible();
    await expect(page.getByText('Grilled chicken with BBQ sauce, red onions, and cilantro')).toBeVisible();

    // expect: Each pizza card has a quantity counter showing '0', a '+' increment button, and a '−' decrement button
    await expect(page.getByRole('button', { name: '+' }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: '−' }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: '+' })).toHaveCount(5);
    await expect(page.getByRole('button', { name: '−' })).toHaveCount(5);

    // 3. Observe the 'Your Order' section
    // expect: The 'Your Order' heading is displayed
    await expect(page.getByRole('heading', { name: 'Your Order' })).toBeVisible();

    // expect: A 'Your Name:' label and text input with placeholder 'Enter your name' is shown
    const nameInput = page.getByRole('textbox', { name: 'Your Name:' });
    await expect(nameInput).toBeVisible();
    await expect(nameInput).toHaveAttribute('placeholder', 'Enter your name');

    // expect: The 'Cart' heading is displayed
    await expect(page.getByRole('heading', { name: 'Cart' })).toBeVisible();

    // expect: The cart shows the message 'Your cart is empty'
    await expect(page.getByText('Your cart is empty')).toBeVisible();

    // expect: The 'Total Items: 0' counter is displayed
    await expect(page.getByText('Total Items: 0')).toBeVisible();

    // expect: The 'Place Order' button is present and disabled
    await expect(page.getByRole('button', { name: 'Place Order' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Place Order' })).toBeDisabled();

    // 4. Observe the 'Order Management' section
    // expect: The 'Order Management' heading is displayed
    await expect(page.getByRole('heading', { name: 'Order Management' })).toBeVisible();

    // expect: An 'Order ID:' label and text input with placeholder 'Enter order ID' is shown
    const orderIdInput = page.getByRole('textbox', { name: 'Order ID:' });
    await expect(orderIdInput).toBeVisible();
    await expect(orderIdInput).toHaveAttribute('placeholder', 'Enter order ID');

    // expect: The 'Look Up Order' button is present and enabled
    await expect(page.getByRole('button', { name: 'Look Up Order' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Look Up Order' })).toBeEnabled();
  });
});
