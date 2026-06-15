# CWS Mantap - E-Commerce Marketplace Platform

A complete, production-ready e-commerce marketplace platform with buyer, seller, and admin roles. Built with React, Node.js, tRPC, and MySQL.

## Features

### 🛍️ Public Marketplace
- **Product Catalog**: Browse products with category filtering
- **Search**: Find products by name and description
- **Product Details**: View images, description, pricing, and customer reviews
- **Ratings & Reviews**: See aggregated ratings and customer feedback
- **Responsive Design**: Mobile-first, works on all devices

### 👤 User Authentication
- **OAuth Login**: Secure Manus OAuth integration
- **User Registration**: Easy sign-up process
- **Three Roles**: Buyer, Seller, Admin with distinct permissions
- **Profile Management**: Update user information

### 🛒 Shopping Experience
- **Shopping Cart**: Add/remove/update items
- **Checkout Flow**: Complete order process
- **Shipping Address**: Enter delivery information
- **Payment Methods**: Select preferred payment option
- **Admin Fees**: Transparent fee breakdown during checkout
- **Order Confirmation**: Instant order creation

### 📦 Order Management
- **Buyer Dashboard**: Track all orders
- **Order Details**: View items, pricing, and shipping status
- **Status Timeline**: See order progress (pending → processing → shipped → delivered)
- **Tracking Number**: Monitor shipment

### ⭐ Review System
- **Gated Reviews**: Submit reviews only after delivery
- **Ratings**: 1-5 star rating system
- **Comments**: Detailed review text
- **Product Ratings**: Aggregated scores on product pages
- **Review Display**: See all customer feedback

### 🏪 Seller Center
- **Seller Registration**: Apply to become a seller
- **Shop Profile**: Customize shop information
- **Product Management**: Upload, edit, delete products
- **Order Processing**: Manage customer orders
- **Sales Statistics**: View sales metrics and revenue
- **Withdrawal System**: Request and track fund withdrawals
- **Bank Account**: Configure bank details for payments

### 👨‍💼 Admin Panel
- **User Management**: View and manage all users
- **Category Management**: Create and manage product categories
- **Product Moderation**: Review and approve products
- **Order Management**: Monitor all orders
- **Sales Analytics**: View revenue and sales statistics
- **Admin Fee Tracking**: Monitor collected fees
- **Seller Approval**: Approve/reject seller applications
- **Withdrawal Approval**: Process seller withdrawals

### 💰 Admin Fee System
- **Percentage-Based**: Configurable admin fee percentage
- **Transparent Breakdown**: Clear fee display during checkout
- **Fee Tracking**: Complete audit log of collected fees
- **Analytics**: Admin dashboard shows fee statistics

## Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, TypeScript, Tailwind CSS 4 |
| **Backend** | Express 4, Node.js, tRPC 11 |
| **Database** | MySQL with Drizzle ORM |
| **Authentication** | Manus OAuth |
| **Deployment** | Manus Webdev Platform |
| **UI Components** | Shadcn/ui, Radix UI |
| **State Management** | React Query, Zustand |
| **Styling** | Tailwind CSS with custom theme |

## Database Schema

### Core Tables

```
users (13 columns)
├── id, email, openId, googleId
├── name, avatar, loginMethod
├── role (user, seller, admin)
├── isEmailVerified, createdAt, updatedAt, lastSignedIn

sellers (18 columns)
├── userId, shopName, shopDescription, shopImage
├── address, phone, bankAccountName, bankAccountNumber
├── rating, totalSales, totalRevenue, totalWithdrawn
├── status (pending, approved, rejected, suspended)

products (14 columns)
├── sellerId, categoryId, name, description
├── price, stock, rating, totalReviews
├── image, images (JSON array)
├── isActive, createdAt, updatedAt

orders (15 columns)
├── userId, sellerId, totalAmount, productAmount
├── adminFeePercentage, adminFeeAmount, shippingCost
├── status, shippingAddress, paymentMethod
├── trackingNumber, notes, createdAt, updatedAt

reviews (8 columns)
├── productId, userId, orderId
├── rating, comment, createdAt, updatedAt

withdrawals (12 columns)
├── sellerId, amount, status
├── bankAccountName, bankAccountNumber, bankName
├── transferProof, notes, rejectionReason
```

## Project Structure

```
cws-mantap-live/
├── client/                          # React frontend
│   ├── src/
│   │   ├── pages/                  # Page components
│   │   │   ├── Home.tsx            # Landing page
│   │   │   ├── ProductDetail.tsx   # Product details
│   │   │   ├── Cart.tsx            # Shopping cart
│   │   │   ├── Orders.tsx          # Order history
│   │   │   ├── SellerDashboard.tsx # Seller dashboard
│   │   │   ├── AdminPanel.tsx      # Admin panel
│   │   │   └── ...
│   │   ├── components/             # Reusable components
│   │   ├── lib/                    # Utilities
│   │   └── App.tsx                 # Main app component
│   └── index.html
│
├── server/                          # Express backend
│   ├── routers.ts                  # tRPC procedures
│   ├── db.ts                       # Database queries
│   ├── storage.ts                  # S3 storage
│   └── _core/                      # Core infrastructure
│
├── drizzle/                         # Database schema
│   ├── schema.ts                   # Table definitions
│   └── migrations/                 # Migration files
│
├── shared/                          # Shared types
│   ├── types.ts                    # TypeScript types
│   └── const.ts                    # Constants
│
├── DEPLOYMENT_GUIDE.md             # Deployment instructions
└── package.json                    # Dependencies
```

## Getting Started

### Prerequisites
- Node.js 18+
- MySQL 8.0+
- npm or pnpm

### Installation

```bash
# Install dependencies
pnpm install

# Set environment variables
cp .env.example .env.local
# Edit .env.local with your configuration

# Run database migrations
pnpm run db:push

# Start development server
pnpm run dev

# Build for production
pnpm run build

# Run tests
pnpm test
```

### Development

```bash
# Start dev server (includes hot reload)
pnpm run dev

# Open browser to http://localhost:3000

# In another terminal, watch for changes
pnpm run dev
```

## API Documentation

### Authentication
- `auth.me` - Get current user
- `auth.logout` - Logout user

### Products
- `products.list` - Get products (paginated)
- `products.getById` - Get product details
- `products.getByCategory` - Get products by category
- `products.search` - Search products
- `products.create` - Create product (seller)
- `products.update` - Update product (seller)
- `products.delete` - Delete product (seller)

### Cart
- `cart.getItems` - Get cart items
- `cart.addItem` - Add to cart
- `cart.removeItem` - Remove from cart
- `cart.updateQuantity` - Update quantity

### Orders
- `orders.create` - Create order
- `orders.getByUser` - Get user orders
- `orders.getBySeller` - Get seller orders
- `orders.getById` - Get order details
- `orders.updateStatus` - Update status

### Reviews
- `reviews.getByProduct` - Get product reviews
- `reviews.create` - Create review
- `reviews.update` - Update review

### Sellers
- `sellers.register` - Register as seller
- `sellers.getProfile` - Get seller profile
- `sellers.updateProfile` - Update profile
- `sellers.getStats` - Get statistics

### Admin
- `admin.getUsers` - Get all users
- `admin.getOrders` - Get all orders
- `admin.getAdminFeeStats` - Get fee statistics
- `admin.approveWithdrawal` - Approve withdrawal

## Key Features Implementation

### Admin Fee System
The platform includes a transparent admin fee system:
- Configurable percentage (default: 1%)
- Calculated on order total
- Displayed during checkout
- Tracked in `adminFeeLogs` table
- Analytics available in admin panel

### Review Gating
Reviews are only allowed after delivery:
- Users can only review orders with status "delivered"
- One review per order
- Prevents duplicate reviews
- Ratings are aggregated on product page

### Role-Based Access Control
Three distinct user roles with different permissions:
- **Buyer**: Browse, purchase, review
- **Seller**: Manage products, process orders, withdraw funds
- **Admin**: Manage all users, products, orders, and fees

### Mobile-First Design
- Responsive layout works on all screen sizes
- Touch-friendly buttons and forms
- Optimized images and assets
- Fast loading times

## Testing

```bash
# Run all tests
pnpm test

# Run specific test file
pnpm test server/auth.logout.test.ts

# Run with coverage
pnpm test --coverage
```

## Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed deployment instructions.

### Quick Deploy
1. Create a production checkpoint
2. Click "Publish" in the Management UI
3. Platform goes live on Manus-hosted domain

### Custom Domain
1. Go to Settings → Domains
2. Purchase or bind existing domain
3. Follow DNS configuration
4. Platform accessible at custom domain

## Performance Optimization

- **Bundle Size**: 874 KB (gzipped: 219 KB)
- **Database Indexes**: Optimized for common queries
- **Caching**: Client-side caching with React Query
- **Images**: Optimized and served via S3

## Security

- **Authentication**: Manus OAuth with secure session cookies
- **Authorization**: Role-based access control
- **Database**: Parameterized queries prevent SQL injection
- **HTTPS**: All connections encrypted
- **CORS**: Properly configured for API access

## Monitoring & Maintenance

- **Error Logs**: Available in Management UI
- **Database Backups**: Automatic daily backups
- **Performance Monitoring**: Built-in analytics
- **Health Checks**: Regular system status checks

## Troubleshooting

### Common Issues

**Database Connection Error**
- Check DATABASE_URL in environment variables
- Verify MySQL server is running
- Check network connectivity

**OAuth Login Not Working**
- Verify VITE_APP_ID is set
- Check OAUTH_SERVER_URL is accessible
- Clear browser cookies

**Images Not Loading**
- Verify S3 credentials
- Check image URLs are correct
- Use manus-upload-file for uploads

## Support

- **Documentation**: See DEPLOYMENT_GUIDE.md
- **Issues**: Check GitHub issues
- **Contact**: Support team at support@manus.im

## License

MIT License - See LICENSE file for details

## Version History

| Version | Date | Status |
|---------|------|--------|
| a46cd601 | Jun 14, 2026 | Production Ready |
| ce745eab | Jun 14, 2026 | Initial Setup |

---

**Platform**: CWS Mantap
**Status**: ✅ Production Ready
**Last Updated**: June 14, 2026
