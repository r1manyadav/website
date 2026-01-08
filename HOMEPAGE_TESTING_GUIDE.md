# ShopKing Homepage - Testing Guide

## Quick Test Instructions

Follow these steps to verify all the new homepage features are working correctly.

---

## Test 1: Deal of the Day Display
**What to check:** The top section shows a featured product with 40% discount

1. Load `index.html` in your browser
2. Look at the top section (after navigation bar)
3. **Expected Result:**
   - See a pink/red banner with "⚡ DEAL OF THE DAY ⚡"
   - Left side shows a product emoji and name
   - Shows "-40% OFF" badge
   - Shows discounted price (smaller font) and original price (strikethrough)
   - Shows "⏱️ Ends in 23:45:30" countdown
   - Has "Add to Cart" button
   - Right side shows motivational text about the deal

✅ **Pass:** All elements visible and properly styled  
❌ **Fail:** Any elements missing or styling broken

---

## Test 2: Deals For You Section
**What to check:** Shows 4 personalized product recommendations

1. Scroll down from Deal of the Day
2. Look for "✨ Deals For You" heading
3. **Expected Result:**
   - Section title "✨ Deals For You"
   - Subtitle "Personalized recommendations just for you"
   - 4 product cards displayed in a grid
   - Each card shows:
     - Red discount badge (top-right corner)
     - Product emoji
     - Product name
     - Category (lowercase, small font)
     - Rating with stars and review count
     - Price and original price (strikethrough)
     - "Add to Cart" button (blue)
     - "View" button (gray)

✅ **Pass:** All 4 products visible with complete information  
❌ **Fail:** Missing products or incomplete information

---

## Test 3: Trending Products Section
**What to check:** Shows 6 highest-rated products

1. Continue scrolling down
2. Look for "🔥 Trending Products" heading
3. **Expected Result:**
   - Section title "🔥 Trending Products"
   - Subtitle "Most popular items this week"
   - 6 product cards in a grid
   - Each card has same layout as Deals For You
   - Products should be sorted by highest rating first

✅ **Pass:** 6 products visible, sorted by rating  
❌ **Fail:** Wrong number of products or incorrect sorting

---

## Test 4: Shop by Category Section
**What to check:** Display 4 category cards

1. Continue scrolling down
2. Look for "Shop by Category" heading
3. **Expected Result:**
   - Section title "Shop by Category"
   - 4 category cards displayed:
     - Electronics 📱
     - Fashion 👕
     - Home 🏠
     - Sports ⚽
   - Each card shows:
     - Large emoji icon
     - Category name
     - Number of products (e.g., "6 products")
   - Cards have hover effect (lift up and shadow)

✅ **Pass:** All 4 categories visible with product count  
❌ **Fail:** Categories missing or product count incorrect

---

## Test 5: Category Click Functionality
**What to check:** Clicking a category shows products in that category

1. Click on any category card (e.g., "Electronics")
2. **Expected Result:**
   - Category cards grid disappears
   - New section appears showing:
     - "Electronics Products" heading (top-left)
     - "← Back" button (top-right)
     - Grid of products in that category
     - Only Electronics products visible (should be specific to category)
   - All products have "Add to Cart" and "View" buttons

3. Click "← Back" button
4. **Expected Result:**
   - Back to category cards view
   - Category products section disappears

✅ **Pass:** Category filtering works correctly  
❌ **Fail:** Wrong products shown or back button doesn't work

---

## Test 6: Add to Cart Functionality
**What to check:** Adding products to cart updates cart count

1. Note the cart icon count (top-right corner)
2. Click "Add to Cart" on any product
3. **Expected Result:**
   - Cart count increases by 1
   - No page reload occurs
   - Product is successfully added

4. Try adding another product
5. **Expected Result:**
   - Cart count increases again
   - Multiple items can be added

✅ **Pass:** Cart updates correctly  
❌ **Fail:** Cart count doesn't update or error occurs

---

## Test 7: View Product Details
**What to check:** Click "View" button opens product modal

1. Click "View" button on any product
2. **Expected Result:**
   - Modal popup appears (semi-transparent background)
   - Shows:
     - Product emoji (large)
     - Product name
     - Rating and review count
     - Current price (large, red text)
     - Product description
     - Category and "In Stock: Yes"
     - "Add to Cart" button (blue)
     - "Close" button (gray)
   - Close button (X) visible in top-right corner

3. Click "Close" button
4. **Expected Result:**
   - Modal closes
   - Back to homepage

5. Click X button to test closing
6. **Expected Result:**
   - Modal closes

✅ **Pass:** Modal opens and closes correctly  
❌ **Fail:** Modal doesn't open, content missing, or close doesn't work

---

## Test 8: Hover Effects
**What to check:** Visual feedback on hover

1. Hover over category cards
2. **Expected Result:**
   - Cards lift up (transform effect)
   - Shadow appears/increases
   
3. Hover over product cards
4. **Expected Result:**
   - Cards lift up slightly
   - Shadow increases
   - Subtle scale effect

5. Hover over buttons
6. **Expected Result:**
   - Button color changes
   - Scale or shadow effect

✅ **Pass:** All hover effects work smoothly  
❌ **Fail:** No hover effects or jerky animations

---

## Test 9: Responsive Design
**What to check:** Page works on different screen sizes

1. Open in desktop browser (1920x1080)
   - **Expected:** All sections side-by-side in grids

2. Resize to tablet (768px)
   - **Expected:** Grid adjusts to 2 columns

3. Resize to mobile (375px)
   - **Expected:** Grid shows 1 column
   - All buttons visible and tappable
   - Text readable

✅ **Pass:** Layout adjusts for all screen sizes  
❌ **Fail:** Content overflows or is unreadable

---

## Test 10: Navigation
**What to check:** Navigation links still work

1. Click "Home" link in navbar
   - Should reload to index.html

2. Click "Products" link
   - Should go to products.html

3. Click "About" link
   - Should go to about.html

4. Click "Contact" link
   - Should go to contact.html

5. Click cart icon
   - Should go to cart.html

✅ **Pass:** All navigation links work  
❌ **Fail:** Links broken or go to wrong pages

---

## Test 11: Console Check
**What to check:** No JavaScript errors in browser console

1. Open Browser DevTools (F12 or Right-click → Inspect)
2. Go to "Console" tab
3. **Expected Result:**
   - No red error messages
   - No warnings about missing elements
   - Products data loads successfully

✅ **Pass:** No errors or warnings  
❌ **Fail:** Errors or warnings displayed

---

## Test 12: Page Load Performance
**What to check:** Page loads quickly

1. Open index.html
2. Note loading time
3. **Expected Result:**
   - Page loads in under 2 seconds
   - All content visible within 1 second
   - Smooth scrolling without lag

✅ **Pass:** Page loads quickly  
❌ **Fail:** Slow loading or lag during scrolling

---

## Troubleshooting Guide

### Problem: Products not showing
**Solution:** 
- Check browser console for JavaScript errors
- Verify script.js is loading correctly
- Check that products data is defined in script.js

### Problem: Categories not showing
**Solution:**
- Check that `displayProductCategories()` is called in DOMContentLoaded
- Verify category names match the product categories

### Problem: Add to Cart doesn't work
**Solution:**
- Check browser console for errors
- Verify localStorage is enabled in browser
- Check that `addToCart()` function exists in script.js

### Problem: Modal doesn't open
**Solution:**
- Verify `productModal` div exists in HTML
- Check that `showProductDetail()` function exists
- Look for JavaScript errors in console

### Problem: Styling looks wrong
**Solution:**
- Clear browser cache (Ctrl+Shift+Del)
- Reload page (Ctrl+Shift+R for hard refresh)
- Check that CSS file is linked correctly in HTML

---

## Browser Compatibility

Tested and working on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

---

## Testing Checklist

- [ ] Deal of the Day displays correctly
- [ ] Deals For You shows 4 recommendations
- [ ] Trending Products shows 6 items
- [ ] Categories display with product count
- [ ] Category click shows filtered products
- [ ] Back button works from category view
- [ ] Add to Cart updates cart count
- [ ] View Details opens modal
- [ ] Modal close buttons work
- [ ] Hover effects work
- [ ] Responsive on all screen sizes
- [ ] All navigation links work
- [ ] No JavaScript errors
- [ ] Page loads quickly

---

## Sign-off

- **Tested By:** ________________
- **Date:** ________________
- **Status:** ☐ Pass  ☐ Fail
- **Comments:** ________________________________________

---

**Last Updated:** January 8, 2026  
**Version:** 1.0
