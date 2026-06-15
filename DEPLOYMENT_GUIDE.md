# CWS Mantap - Deployment & APK Build Guide

## Project Overview

**CWS Mantap** is a complete e-commerce marketplace platform featuring:
- Public product catalog with search and category browsing
- User authentication with OAuth (Manus OAuth)
- Three user roles: Buyer, Seller, Admin
- Shopping cart and checkout with admin fee calculation
- Order tracking and management
- Review and rating system (gated by delivery status)
- Seller Center with product management and withdrawal system
- Admin Panel with user management, analytics, and moderation
- Responsive mobile-first UI with smooth animations

## Technology Stack

- **Frontend**: React 19, Tailwind CSS 4, TypeScript
- **Backend**: Express 4, tRPC 11, Node.js
- **Database**: MySQL (Drizzle ORM)
- **Authentication**: Manus OAuth
- **Deployment**: Manus Webdev Platform

## Database Schema

The application uses 11 tables:
- `users` - User accounts with roles (buyer, seller, admin)
- `sellers` - Seller profiles and shop information
- `categories` - Product categories
- `products` - Product listings
- `carts` - Shopping cart items
- `orders` - Customer orders
- `orderItems` - Items within orders
- `reviews` - Product reviews and ratings
- `adminFeeLogs` - Admin fee tracking
- `withdrawals` - Seller withdrawal requests

## API Endpoints (tRPC)

### Products
- `products.list` - Get paginated product list
- `products.getById` - Get single product details
- `products.getByCategory` - Get products by category
- `products.search` - Search products
- `products.create` - Create new product (seller)
- `products.update` - Update product (seller)
- `products.delete` - Delete product (seller)

### Cart
- `cart.getItems` - Get user's cart items
- `cart.addItem` - Add item to cart
- `cart.removeItem` - Remove item from cart
- `cart.updateQuantity` - Update item quantity

### Orders
- `orders.create` - Create new order
- `orders.getByUser` - Get user's orders
- `orders.getBySeller` - Get seller's orders
- `orders.getById` - Get order details
- `orders.updateStatus` - Update order status (seller/admin)

### Reviews
- `reviews.getByProduct` - Get product reviews
- `reviews.create` - Create review (after delivery)
- `reviews.update` - Update review

### Sellers
- `sellers.register` - Register as seller
- `sellers.getProfile` - Get seller profile
- `sellers.updateProfile` - Update seller profile
- `sellers.getStats` - Get seller statistics

### Admin
- `admin.getUsers` - Get all users
- `admin.getOrders` - Get all orders
- `admin.getAdminFeeStats` - Get admin fee statistics
- `admin.approveWithdrawal` - Approve seller withdrawal

## Deployment Instructions

### Step 1: Create Production Checkpoint

A production checkpoint has already been created (version: a46cd601). This contains:
- All database tables created and verified
- Complete API implementation
- All frontend pages with CWS Mantap branding
- Successful build without errors

### Step 2: Deploy to Live Web

To deploy the CWS Mantap platform to a live URL:

1. Open the Manus Management UI for this project
2. Click the **Publish** button in the top-right corner
3. The system will deploy the application to a live Manus-hosted domain
4. Your live URL will be displayed (format: `https://cws-mantap-live.manus.space`)

### Step 3: Configure Custom Domain (Optional)

If you want to use a custom domain:
1. Go to Settings → Domains in the Management UI
2. Purchase a new domain or bind an existing one
3. Follow the DNS configuration instructions
4. Your platform will be accessible at your custom domain

### Step 4: Environment Variables

The following environment variables are automatically configured:
- `DATABASE_URL` - MySQL connection string
- `JWT_SECRET` - Session cookie signing secret
- `VITE_APP_ID` - Manus OAuth application ID
- `OAUTH_SERVER_URL` - Manus OAuth backend URL
- `VITE_OAUTH_PORTAL_URL` - Manus login portal URL

No manual configuration is needed for these.

## APK Build Instructions

To build an APK for Android deployment:

### Option 1: Using React Native (Recommended)

```bash
# Install React Native CLI
npm install -g react-native-cli

# Create a React Native project from the web app
npx react-native init CWSMantapMobile

# Copy the shared logic and API client
cp -r /home/ubuntu/cws-mantap-live/shared ./CWSMantapMobile/
cp -r /home/ubuntu/cws-mantap-live/client/src/lib ./CWSMantapMobile/src/

# Install dependencies
cd CWSMantapMobile
npm install

# Build APK for Android
npx react-native run-android --variant=release
```

### Option 2: Using Expo (Faster for Testing)

```bash
# Install Expo CLI
npm install -g expo-cli

# Create Expo project
expo init CWSMantapMobile --template

# Build APK
cd CWSMantapMobile
expo build:android -t apk
```

### Option 3: Using Capacitor (Best for Web-to-Mobile)

```bash
# Install Capacitor
npm install @capacitor/core @capacitor/cli

# Initialize Capacitor
npx cap init CWSMantap com.cwsmantap.app

# Add Android platform
npx cap add android

# Build web assets
npm run build

# Copy assets to Android
npx cap copy

# Build APK
cd android
./gradlew assembleRelease
```

## Testing the Platform

### Manual Testing Checklist

- [ ] Home page loads with hero section and feature cards
- [ ] Product catalog displays products
- [ ] Product detail page shows images, description, and reviews
- [ ] Add to cart functionality works
- [ ] Checkout flow completes successfully
- [ ] Admin fee is calculated and displayed
- [ ] Order history shows created orders
- [ ] Seller registration form works
- [ ] Seller dashboard displays statistics
- [ ] Admin panel shows user and order management
- [ ] Review submission works after delivery
- [ ] Mobile responsive design works on small screens

### API Testing

You can test the API endpoints using:

```bash
# Using curl
curl -X POST http://localhost:3000/api/trpc/products.list \
  -H "Content-Type: application/json" \
  -d '{"limit": 10, "offset": 0}'

# Using the tRPC client in the browser console
trpc.products.list.query({ limit: 10, offset: 0 })
```

## Monitoring & Maintenance

### Error Logs

Check the application logs in the Management UI:
- Dashboard → Logs
- Look for any errors or warnings

### Database Backups

The database is automatically backed up by Manus. To restore:
1. Contact Manus support
2. Provide the backup date you want to restore
3. The database will be restored to that point

### Performance Optimization

If the application is slow:
1. Check the bundle size in the build output
2. Consider code-splitting large components
3. Enable caching for static assets
4. Monitor database query performance

## Troubleshooting

### Issue: "Database not available"

**Solution**: Check that the DATABASE_URL environment variable is set correctly in the Management UI Settings.

### Issue: OAuth login not working

**Solution**: 
1. Verify VITE_APP_ID is correctly set
2. Check that OAUTH_SERVER_URL is accessible
3. Clear browser cookies and try again

### Issue: Images not loading

**Solution**:
1. Check that image URLs are using the correct storage path
2. Verify S3 credentials are configured
3. Use the `manus-upload-file` command to upload images

### Issue: High bundle size warning

**Solution**:
1. Use dynamic imports for large components
2. Tree-shake unused dependencies
3. Consider using a CDN for large libraries

## Support & Resources

- **Manus Documentation**: https://docs.manus.im
- **tRPC Documentation**: https://trpc.io
- **React Documentation**: https://react.dev
- **Tailwind CSS Documentation**: https://tailwindcss.com

## Next Steps

1. ✅ Database setup complete
2. ✅ API implementation complete
3. ✅ Frontend pages complete
4. ⏳ **Deploy to production** (click Publish button)
5. ⏳ Build APK for Android
6. ⏳ Test on production
7. ⏳ Monitor and maintain

---

**Last Updated**: June 14, 2026
**Platform Version**: a46cd601
**Status**: Ready for Production Deployment
