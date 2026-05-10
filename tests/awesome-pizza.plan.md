# Awesome Pizza - Comprehensive Test Plan

## Application Overview

Awesome Pizza is a single-page pizza ordering web application accessible at http://localhost:3000/. The application allows customers to browse a daily menu of 5 pizzas, add items to a cart with quantity controls, enter their name, and place orders. A built-in Order Management panel lets staff (or customers) look up orders by ID and advance orders through a status lifecycle: RECEIVED -> DELIVERING -> DELIVERED, or cancel them (RECEIVED -> CANCELED). The UI also supports a toggleable dark/light theme. The backend exposes a REST API with endpoints: GET /api/daily-menu, POST /api/orders, GET /api/orders/:id, and PUT /api/orders/:id.

## Test Scenarios

### 1. Page Load and Menu Display

**Seed:** `tests/seed.spec.ts`

#### 1.1. Page loads with correct title and all sections visible

**File:** `tests/page-load/page-loads-correctly.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ in a fresh browser tab
    - expect: The page title is 'Awesome Pizza - Order Online'
    - expect: The header shows the 'Awesome Pizza' heading with a pizza emoji
    - expect: The subtitle 'Delicious pizzas delivered to your door!' is displayed
    - expect: A 'Toggle dark theme' button showing the moon emoji (🌙) is visible in the header
  2. Observe the 'Today's Menu' section
    - expect: The 'Today's Menu' heading is displayed
    - expect: Exactly 5 pizza cards are visible: Margherita Pizza, Pepperoni Pizza, Quattro Stagioni, Vegetarian Delight, BBQ Chicken Pizza
    - expect: Each pizza card shows a pizza image, name heading, and description text
    - expect: Each pizza card has a quantity counter showing '0', a '+' increment button, and a '−' decrement button
  3. Observe the 'Your Order' section
    - expect: The 'Your Order' heading is displayed
    - expect: A 'Your Name:' label and text input with placeholder 'Enter your name' is shown
    - expect: The 'Cart' heading is displayed
    - expect: The cart shows the message 'Your cart is empty'
    - expect: The 'Total Items: 0' counter is displayed
    - expect: The 'Place Order' button is present and disabled
  4. Observe the 'Order Management' section
    - expect: The 'Order Management' heading is displayed
    - expect: An 'Order ID:' label and text input with placeholder 'Enter order ID' is shown
    - expect: The 'Look Up Order' button is present and enabled

#### 1.2. Daily menu is loaded from the API

**File:** `tests/page-load/daily-menu-api.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ and intercept network requests
    - expect: A GET request is made to /api/daily-menu
    - expect: The response status is 200 OK
  2. Verify all menu items are rendered from API data
    - expect: All 5 pizza names and descriptions match the data returned by the /api/daily-menu endpoint
    - expect: Each pizza card has an image that loads without error

### 2. Pizza Quantity Controls

**Seed:** `tests/seed.spec.ts`

#### 2.1. Increment quantity on a pizza card

**File:** `tests/quantity/increment-quantity.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state, all quantities at 0)
    - expect: All pizza quantity counters display '0'
  2. Click the '+' button on the Margherita Pizza card once
    - expect: The Margherita Pizza quantity counter changes from '0' to '1'
    - expect: The cart under 'Your Order' now shows 'Margherita Pizza' with 'Quantity: 1'
    - expect: The 'Total Items: 1' counter updates accordingly
    - expect: All other pizza quantity counters remain at '0'
  3. Click the '+' button on the Margherita Pizza card a second time
    - expect: The Margherita Pizza quantity counter changes from '1' to '2'
    - expect: The cart shows 'Margherita Pizza' with 'Quantity: 2'
    - expect: The 'Total Items: 2' counter updates accordingly

#### 2.2. Decrement quantity on a pizza card

**File:** `tests/quantity/decrement-quantity.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state), then click '+' three times on the Pepperoni Pizza card
    - expect: The Pepperoni Pizza quantity counter shows '3'
    - expect: The cart shows 'Pepperoni Pizza' with 'Quantity: 3'
    - expect: Total Items shows '3'
  2. Click the '−' button on the Pepperoni Pizza card once
    - expect: The Pepperoni Pizza quantity counter decreases from '3' to '2'
    - expect: The cart shows 'Pepperoni Pizza' with 'Quantity: 2'
    - expect: Total Items shows '2'

#### 2.3. Decrement quantity to zero removes item from cart

**File:** `tests/quantity/decrement-to-zero-removes-from-cart.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, click '+' once on the BBQ Chicken Pizza card
    - expect: BBQ Chicken Pizza quantity counter shows '1'
    - expect: The cart contains 'BBQ Chicken Pizza' with 'Quantity: 1'
    - expect: Total Items shows '1'
  2. Click the '−' button on the BBQ Chicken Pizza card once
    - expect: The BBQ Chicken Pizza quantity counter returns to '0'
    - expect: The cart no longer shows BBQ Chicken Pizza
    - expect: The cart shows 'Your cart is empty'
    - expect: Total Items shows '0'

#### 2.4. Decrement quantity does not go below zero

**File:** `tests/quantity/decrement-below-zero.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state, all quantities at 0)
    - expect: All pizza quantity counters display '0'
  2. Click the '−' button on the Margherita Pizza card (quantity is already 0)
    - expect: The Margherita Pizza quantity counter remains at '0'
    - expect: The cart remains empty with 'Your cart is empty' message
    - expect: Total Items remains '0'
    - expect: No error message is displayed

#### 2.5. Multiple pizza types can be added to cart simultaneously

**File:** `tests/quantity/multiple-pizza-types-in-cart.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, click '+' twice on the Margherita Pizza card
    - expect: Margherita Pizza quantity shows '2'
  2. Click '+' once on the Quattro Stagioni card
    - expect: Quattro Stagioni quantity shows '1'
  3. Click '+' three times on the Vegetarian Delight card
    - expect: Vegetarian Delight quantity shows '3'
  4. Observe the cart contents
    - expect: The cart shows three separate line items: 'Margherita Pizza – Quantity: 2', 'Quattro Stagioni – Quantity: 1', 'Vegetarian Delight – Quantity: 3'
    - expect: Total Items shows '6'
    - expect: Each cart line item has a 'Remove' button

### 3. Cart Management

**Seed:** `tests/seed.spec.ts`

#### 3.1. Remove button removes a specific item from cart

**File:** `tests/cart/remove-item-from-cart.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, add 2 Margherita Pizzas and 1 Pepperoni Pizza to the cart
    - expect: Cart shows two items: Margherita Pizza (Quantity: 2) and Pepperoni Pizza (Quantity: 1)
    - expect: Total Items shows '3'
  2. Click the 'Remove' button next to the Margherita Pizza entry in the cart
    - expect: Margherita Pizza is removed from the cart
    - expect: The Margherita Pizza quantity counter in the menu resets to '0'
    - expect: The cart only shows Pepperoni Pizza (Quantity: 1)
    - expect: Total Items shows '1'

#### 3.2. Place Order button is disabled when cart is empty

**File:** `tests/cart/place-order-disabled-empty-cart.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state, empty cart)
    - expect: The cart shows 'Your cart is empty'
    - expect: Total Items shows '0'
  2. Enter a name in the 'Your Name:' field (e.g. 'Test User')
    - expect: The name is entered correctly in the field
  3. Observe the 'Place Order' button state
    - expect: The 'Place Order' button remains disabled even with a name entered but an empty cart
    - expect: The button cannot be clicked

#### 3.3. Place Order button is disabled when name is empty

**File:** `tests/cart/place-order-disabled-no-name.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state)
    - expect: The 'Your Name:' field is empty
    - expect: The 'Place Order' button is disabled
  2. Click the '+' button on the Pepperoni Pizza card to add 1 pizza to the cart
    - expect: Pepperoni Pizza is added to cart
    - expect: Total Items shows '1'
  3. Leave the 'Your Name:' field empty and observe the 'Place Order' button
    - expect: The 'Place Order' button remains disabled
    - expect: The button cannot be clicked

#### 3.4. Place Order button becomes enabled when name is entered and cart is not empty

**File:** `tests/cart/place-order-enabled.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state)
    - expect: The 'Place Order' button is disabled
  2. Click '+' on the Margherita Pizza card to add 1 item
    - expect: Margherita Pizza appears in the cart with Quantity: 1
  3. Type 'John Doe' in the 'Your Name:' field
    - expect: The 'Place Order' button becomes enabled and clickable

### 4. Order Placement

**Seed:** `tests/seed.spec.ts`

#### 4.1. Successful order placement happy path

**File:** `tests/orders/place-order-success.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state)
    - expect: Page loads correctly with empty cart
  2. Click '+' twice on the Margherita Pizza card and once on the Pepperoni Pizza card
    - expect: Cart shows Margherita Pizza (Quantity: 2) and Pepperoni Pizza (Quantity: 1)
    - expect: Total Items shows '3'
  3. Type 'John Doe' in the 'Your Name:' field
    - expect: The 'Place Order' button becomes enabled
  4. Click the 'Place Order' button
    - expect: A POST request is sent to /api/orders with status 201 Created
    - expect: A success notification appears at the bottom of the page with the message: 'Order placed successfully! Order ID: <order-id>'
    - expect: The cart is cleared — 'Your cart is empty' is shown
    - expect: Total Items resets to '0'
    - expect: The 'Your Name:' field is cleared
    - expect: The 'Place Order' button returns to a disabled state
    - expect: All pizza quantity counters in the menu reset to '0'
  5. Observe the Order Management section
    - expect: The Order ID text field is auto-populated with the new order's ID
    - expect: The order details are displayed showing: Order ID, Customer name as 'John Doe', Status as 'RECEIVED'
    - expect: The order items list shows: Margherita Pizza ×2 and Pepperoni Pizza ×1
    - expect: Two action buttons are visible: 'Mark as Delivering' and 'Cancel Order'

#### 4.2. Order placement sends correct data to the API

**File:** `tests/orders/place-order-api-payload.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state), intercept POST requests to /api/orders
    - expect: Network interception is active
  2. Add 1 Vegetarian Delight and 2 BBQ Chicken Pizzas to the cart, type 'Alice' in the name field, then click 'Place Order'
    - expect: The POST request body contains the customer name 'Alice'
    - expect: The POST request body contains order items matching Vegetarian Delight ×1 and BBQ Chicken Pizza ×2
    - expect: The API responds with a 201 status and a generated order ID

#### 4.3. Order with a single pizza item can be placed

**File:** `tests/orders/place-order-single-item.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state)
    - expect: Page loads with empty cart
  2. Add 1 Quattro Stagioni pizza to the cart, type 'Bob' in the name field, then click 'Place Order'
    - expect: The order is placed successfully
    - expect: A success notification appears with the order ID
    - expect: The order management panel shows Customer: Bob, Status: RECEIVED, and the single item Quattro Stagioni ×1

#### 4.4. Order with high quantity of a single item can be placed

**File:** `tests/orders/place-order-high-quantity.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state)
    - expect: Page loads with empty cart
  2. Click '+' 10 times on the Margherita Pizza card
    - expect: Margherita Pizza quantity counter shows '10'
    - expect: Cart shows Margherita Pizza Quantity: 10
    - expect: Total Items shows '10'
  3. Type 'Carol' in the name field and click 'Place Order'
    - expect: The order is placed successfully
    - expect: The order management panel shows Margherita Pizza ×10

### 5. Order Status Management

**Seed:** `tests/seed.spec.ts`

#### 5.1. Advance order from RECEIVED to DELIVERING

**File:** `tests/order-status/received-to-delivering.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, add 1 Margherita Pizza, enter name 'Test Customer', and click 'Place Order'
    - expect: Order is placed successfully
    - expect: Order Management shows Status: RECEIVED
    - expect: Buttons 'Mark as Delivering' and 'Cancel Order' are visible
  2. Click the 'Mark as Delivering' button
    - expect: A PUT request is sent to /api/orders/<order-id> with status 200 OK
    - expect: A notification appears with the message 'Order status updated to DELIVERING'
    - expect: The Status field in the order details updates to 'DELIVERING'
    - expect: The 'Mark as Delivering' button changes to 'Mark as Delivered'
    - expect: The 'Cancel Order' button disappears

#### 5.2. Advance order from DELIVERING to DELIVERED

**File:** `tests/order-status/delivering-to-delivered.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, place an order, then click 'Mark as Delivering' to get the order to DELIVERING status
    - expect: Order status shows DELIVERING
    - expect: Only 'Mark as Delivered' button is visible
  2. Click the 'Mark as Delivered' button
    - expect: A PUT request is sent to /api/orders/<order-id> with status 200 OK
    - expect: A notification appears with the message 'Order status updated to DELIVERED'
    - expect: The Status field updates to 'DELIVERED'
    - expect: No action buttons are displayed (order lifecycle is complete)

#### 5.3. Cancel an order in RECEIVED status

**File:** `tests/order-status/cancel-received-order.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, place an order (add 1 pizza, enter a name, click 'Place Order')
    - expect: Order is placed with Status: RECEIVED
    - expect: Buttons 'Mark as Delivering' and 'Cancel Order' are visible
  2. Click the 'Cancel Order' button
    - expect: A PUT request is sent to /api/orders/<order-id> with status 200 OK
    - expect: A notification appears with the message 'Order status updated to CANCELED'
    - expect: The Status field updates to 'CANCELED'
    - expect: No action buttons are displayed

#### 5.4. Full order lifecycle: RECEIVED to DELIVERING to DELIVERED

**File:** `tests/order-status/full-lifecycle.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, place an order with 1 Pepperoni Pizza and name 'Dave'
    - expect: Order status is RECEIVED
    - expect: 'Mark as Delivering' and 'Cancel Order' buttons are visible
  2. Click 'Mark as Delivering'
    - expect: Status updates to DELIVERING
    - expect: Only 'Mark as Delivered' button is visible
  3. Click 'Mark as Delivered'
    - expect: Status updates to DELIVERED
    - expect: No action buttons remain
    - expect: The order details (Order ID, Customer: Dave, Items) are still visible in the Order Management section

#### 5.5. No action buttons shown for DELIVERED order

**File:** `tests/order-status/no-actions-for-delivered.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, place an order, advance it to DELIVERED status (RECEIVED -> DELIVERING -> DELIVERED)
    - expect: Order status shows DELIVERED
  2. Observe the order management panel for action buttons
    - expect: No 'Mark as Delivering', 'Mark as Delivered', or 'Cancel Order' buttons are present
    - expect: The order details remain visible (read-only)

#### 5.6. No action buttons shown for CANCELED order

**File:** `tests/order-status/no-actions-for-canceled.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, place an order, then click 'Cancel Order'
    - expect: Order status shows CANCELED
  2. Observe the order management panel for action buttons
    - expect: No action buttons are visible
    - expect: The order details remain visible (read-only)

### 6. Order Lookup

**Seed:** `tests/seed.spec.ts`

#### 6.1. Look up an existing order by ID

**File:** `tests/order-lookup/lookup-existing-order.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, place an order (1 Margherita Pizza, name 'Eve'), note the generated Order ID from the success notification
    - expect: Order is placed, Order ID is shown in success message and auto-populated in the Order ID field
  2. Clear the Order ID field and manually type in the previously noted Order ID, then click 'Look Up Order'
    - expect: A GET request is sent to /api/orders/<order-id> with status 200 OK
    - expect: The order details are displayed: Order ID, Customer: Eve, Status: RECEIVED, Order Items: Margherita Pizza ×1
    - expect: The appropriate action buttons are shown ('Mark as Delivering' and 'Cancel Order')

#### 6.2. Look up an order with an invalid ID shows error message

**File:** `tests/order-lookup/lookup-invalid-order-id.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state)
    - expect: The Order ID field is empty
  2. Type 'invalid-order-id-99999' in the Order ID field and click 'Look Up Order'
    - expect: A GET request is sent to /api/orders/invalid-order-id-99999 with status 404 Not Found
    - expect: An error notification appears at the bottom of the page containing text such as 'Order not found'
    - expect: No order details are displayed in the Order Management section

#### 6.3. Look up an order with an empty ID shows validation message

**File:** `tests/order-lookup/lookup-empty-order-id.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state, Order ID field empty)
    - expect: The Order ID field is empty
  2. Click the 'Look Up Order' button without entering an Order ID
    - expect: No API request is sent to /api/orders
    - expect: A validation message appears reading 'Please enter an order ID'
    - expect: No order details panel is shown

#### 6.4. Order ID field is auto-populated after placing an order

**File:** `tests/order-lookup/order-id-auto-populated.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state)
    - expect: The Order ID field is empty
  2. Add a pizza to the cart, enter a name, click 'Place Order'
    - expect: After order placement, the Order ID field in the Order Management section is automatically populated with the new order's ID
    - expect: The order details are immediately shown without needing to click 'Look Up Order'

### 7. Dark Theme Toggle

**Seed:** `tests/seed.spec.ts`

#### 7.1. Toggle dark theme activates dark mode

**File:** `tests/theme/toggle-dark-theme.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/ (fresh state)
    - expect: The theme toggle button shows the moon emoji (🌙)
    - expect: The page is rendered in light mode
  2. Click the 'Toggle dark theme' button
    - expect: The theme toggle button icon changes from 🌙 to ☀️
    - expect: The page applies a dark theme (background and text colors change to dark mode styles)

#### 7.2. Toggle dark theme back to light mode

**File:** `tests/theme/toggle-back-to-light-theme.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, click the 'Toggle dark theme' button once to enter dark mode
    - expect: The button icon shows ☀️
    - expect: The page is in dark mode
  2. Click the 'Toggle dark theme' button again
    - expect: The button icon changes back to 🌙
    - expect: The page returns to light mode appearance

#### 7.3. Dark theme does not affect cart or order functionality

**File:** `tests/theme/dark-theme-functional.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, click the 'Toggle dark theme' button to enable dark mode
    - expect: Page is in dark mode
  2. Add 1 Margherita Pizza to the cart and enter 'Frank' in the name field
    - expect: Cart updates normally in dark mode
    - expect: 'Place Order' button becomes enabled
  3. Click 'Place Order'
    - expect: Order is placed successfully regardless of the theme setting
    - expect: Success notification appears
    - expect: Cart is cleared
    - expect: Order Management panel displays the new order

### 8. Edge Cases and Boundary Conditions

**Seed:** `tests/seed.spec.ts`

#### 8.1. Name field accepts whitespace-only input

**File:** `tests/edge-cases/name-whitespace-only.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, add 1 pizza to the cart, then type only spaces (e.g. '   ') in the 'Your Name:' field
    - expect: Observe whether the 'Place Order' button becomes enabled or stays disabled
  2. If the button is enabled, click 'Place Order'
    - expect: The application either prevents placing the order with a whitespace-only name, or places it — document the actual behavior for validation requirement decisions

#### 8.2. Name field accepts special characters

**File:** `tests/edge-cases/name-special-characters.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, add 1 pizza, type a name with special characters such as 'O'Brien & Co <script>' in the name field, and click 'Place Order'
    - expect: The order is placed without crashing or injecting scripts
    - expect: The order management panel displays the customer name as entered (or sanitized appropriately)

#### 8.3. Name field accepts very long input

**File:** `tests/edge-cases/name-very-long-input.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, add 1 pizza, type a 200-character string in the 'Your Name:' field, then click 'Place Order'
    - expect: The application either accepts the long name and places the order, or displays an appropriate validation error
    - expect: The UI does not break or overflow visually

#### 8.4. Multiple rapid clicks on Place Order do not create duplicate orders

**File:** `tests/edge-cases/rapid-place-order-clicks.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, add 1 Margherita Pizza, type 'Greg' in the name field
    - expect: 'Place Order' button is enabled
  2. Click the 'Place Order' button multiple times in rapid succession (double-click or triple-click)
    - expect: Only one POST request is sent to /api/orders
    - expect: Only one order is created
    - expect: Only one success notification is shown

#### 8.5. Order ID lookup is case-sensitive

**File:** `tests/edge-cases/order-id-case-sensitivity.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, place an order and note the exact Order ID (e.g. 'order-1234567890-100')
    - expect: Order is placed successfully with a known Order ID
  2. Type the Order ID in uppercase in the Order ID field (e.g. 'ORDER-1234567890-100') and click 'Look Up Order'
    - expect: The lookup either finds the order (case-insensitive) or returns a 'not found' error (case-sensitive) — document actual behavior

#### 8.6. Cart persists while navigating within the page

**File:** `tests/edge-cases/cart-persists-on-page.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, add 2 Margherita Pizzas and enter 'Helen' in the name field
    - expect: Cart shows Margherita Pizza Quantity: 2
    - expect: Total Items: 2
  2. Scroll to the Order Management section and interact with the Order ID lookup field, then scroll back up
    - expect: Cart contents are unchanged: still shows Margherita Pizza Quantity: 2
    - expect: The name 'Helen' is still in the name field

#### 8.7. Cart state resets after a successful order placement

**File:** `tests/edge-cases/cart-resets-after-order.spec.ts`

**Steps:**
  1. Navigate to http://localhost:3000/, add 2 Pepperoni Pizzas and 1 BBQ Chicken Pizza, type 'Ivan' in the name field, then click 'Place Order'
    - expect: Order is placed successfully
  2. Observe all UI state after successful order placement
    - expect: Cart shows 'Your cart is empty'
    - expect: Total Items shows '0'
    - expect: The 'Your Name:' field is cleared
    - expect: All pizza quantity counters in the menu are reset to '0'
    - expect: The 'Place Order' button is disabled
