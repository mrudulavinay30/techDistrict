# Catalog of Resolved Bugs & Issues

This document records the bugs and technical gaps resolved in the **TechDistrict** e-commerce platform during the stabilization phase.

---

### 1. Password Field UI Overlap (Ant Design)
*   **Symptom**: Ant Design password fields had visual overlap issues where the visibility toggle eye icon was rendered on top of the text, caused by background styling conflicts inside the affix wrapper input field.
*   **Resolution**: Added global CSS overrides to `frontend/src/index.css` targeting `.ant-input-affix-wrapper input.ant-input` to set a transparent background, allowing the text and prefix/suffix icons to co-exist cleanly.

### 2. Non-Responsive Cards (Profile, Login, & Register)
*   **Symptom**: Card containers on the Login, Register, and Profile pages used rigid static widths, causing horizontal layout overflows and broken layouts on mobile screens.
*   **Resolution**: Refactored card wrapping structures in `frontend/src/pages/Login.jsx`, `Register.jsx`, and `Profile.jsx` to utilize `width: '100%'` with responsive constraints like `maxWidth: '450px'` (for login/register cards) and `maxWidth: '800px'` (for profile) to ensure smooth scaling across all mobile devices.

### 3. Broken Images in "Smart Home" Category
*   **Symptom**: Several products under the "Smart Home" category displayed broken image icons due to invalid or dead Unsplash URLs in the mock database data.
*   **Resolution**: Modified `backend/seed_products.js` with working, high-quality image URLs from Unsplash for all Smart Home devices, and ran the seeding script (`node seed_products.js`) to refresh the database records.

### 4. Missing Order Details Page Implementation
*   **Symptom**: Clicking the "Details" action on the "My Orders" dashboard led to a basic skeleton page with incorrect metadata, missing dates, and a lack of visual theme matching.
*   **Resolution**: Implemented a comprehensive, dark-themed `OrderDetail.jsx` page and routed it via `/order/:id` as a private route in `frontend/src/App.jsx`. The page displays:
    *   Detailed order metadata (Date, Payment Method, Order ID).
    *   Shipping address card.
    *   Real-time status tags for payment (`Paid` vs. `Unpaid`) and delivery (`Processing` vs. `Delivered`).
    *   Purchased items list with links to respective product pages.
    *   An itemized checkout receipt breakdown (Subtotal, GST 18%, Shipping, Total).

### 5. Lack of Payment Validation & Mock Payment Logic
*   **Symptom**: The Checkout payment portal accepted any format for card numbers, expiry dates, and CVVs, and lacked connection to the backend payment status updates, leaving orders in a default state.
*   **Resolution**: 
    *   Improved validation schemas in `frontend/src/pages/Checkout.jsx` using regex patterns to enforce:
        *   **Card Number**: Exactly 16 digits.
        *   **Expiry**: `MM/YY` format validation.
        *   **CVV**: Exactly 3 digits.
    *   Implemented mock transaction checks: entering CVV `999` (or UPI starting with `fail` or Bank value `fail`) triggers a simulated payment failure, leaving the order stored but `Unpaid`.
    *   Entering a successful card (e.g., CVV `123`) invokes the backend `PUT /api/orders/:id/pay` route to mark the order as `Paid` in MongoDB.
