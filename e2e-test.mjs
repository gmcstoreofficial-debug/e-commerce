#!/usr/bin/env node

/**
 * CWS Mantap - End-to-End Testing Script
 * Tests complete marketplace flow: Seller Registration → Product Upload → Buyer Registration → Checkout → Order Tracking
 */

// Using native Node.js fetch (available in Node 18+)

const BASE_URL = 'http://localhost:3000';
const API_URL = `${BASE_URL}/api/trpc`;

// Test data
const testData = {
  seller: {
    shopName: 'Toko Test Seller',
    shopDescription: 'Toko untuk testing CWS Mantap',
    address: 'Jl. Test No. 123, Bandung',
    phone: '081234567890',
    bankAccount: '1234567890',
    bankName: 'BCA',
  },
  product: {
    name: 'Produk Test Premium',
    description: 'Produk berkualitas tinggi untuk testing',
    price: 100000,
    categoryId: 1,
    stock: 50,
    image: 'https://via.placeholder.com/300x300?text=Test+Product',
  },
  buyer: {
    shippingAddress: 'Jl. Pembeli No. 456, Jakarta',
    paymentMethod: 'transfer_bank',
  },
};

let testResults = {
  passed: 0,
  failed: 0,
  errors: [],
};

// Utility functions
async function makeRequest(endpoint, method = 'GET', data = null) {
  try {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (data) {
      options.body = JSON.stringify(data);
    }

    const response = await fetch(`${API_URL}${endpoint}`, options);
    const result = await response.json();

    return { success: response.ok, status: response.status, data: result };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function logTest(name, passed, details = '') {
  const status = passed ? '✅ PASS' : '❌ FAIL';
  console.log(`${status} - ${name}${details ? ': ' + details : ''}`);
  
  if (passed) {
    testResults.passed++;
  } else {
    testResults.failed++;
    testResults.errors.push(name);
  }
}

// Test suites
async function testSellerRegistration() {
  console.log('\n🔧 PHASE 1: Testing Seller Registration\n');

  // Test 1: Register seller
  console.log('Test 1.1: Seller Registration');
  const sellerRes = await makeRequest('/sellers.register.mutate', 'POST', {
    json: testData.seller,
  });
  
  const sellerRegistered = sellerRes.success || sellerRes.data?.result?.data?.success;
  logTest('Seller registration API', sellerRegistered, sellerRes.data?.result?.error?.message);

  return sellerRegistered;
}

async function testProductUpload() {
  console.log('\n📦 PHASE 2: Testing Product Upload\n');

  // Test 2: Create product
  console.log('Test 2.1: Product Creation');
  const productRes = await makeRequest('/products.create.mutate', 'POST', {
    json: testData.product,
  });

  const productCreated = productRes.success || productRes.data?.result?.data?.success;
  logTest('Product creation API', productCreated, productRes.data?.result?.error?.message);

  return productCreated;
}

async function testProductListing() {
  console.log('\n📋 PHASE 3: Testing Product Listing\n');

  // Test 3: Get products
  console.log('Test 3.1: Product Listing');
  const productsRes = await makeRequest('/products.list.query');

  const productsListed = productsRes.success && Array.isArray(productsRes.data?.result?.data);
  logTest('Product listing API', productsListed, `Found ${productsRes.data?.result?.data?.length || 0} products`);

  return productsRes.data?.result?.data || [];
}

async function testShoppingCart(productId) {
  console.log('\n🛒 PHASE 4: Testing Shopping Cart\n');

  // Test 4: Add to cart
  console.log('Test 4.1: Add to Cart');
  const cartRes = await makeRequest('/cart.add.mutate', 'POST', {
    json: { productId, quantity: 2 },
  });

  const cartAdded = cartRes.success || cartRes.data?.result?.data?.success;
  logTest('Add to cart API', cartAdded, cartRes.data?.result?.error?.message);

  // Test 5: Get cart items
  console.log('Test 4.2: Get Cart Items');
  const cartItemsRes = await makeRequest('/cart.list.query');

  const cartItems = cartItemsRes.data?.result?.data || [];
  const hasItems = Array.isArray(cartItems) && cartItems.length > 0;
  logTest('Get cart items API', hasItems, `Found ${cartItems.length} items`);

  return cartItems;
}

async function testCheckout(cartItems) {
  console.log('\n💳 PHASE 5: Testing Checkout\n');

  if (!cartItems || cartItems.length === 0) {
    console.log('❌ No cart items to checkout');
    return null;
  }

  // Test 6: Checkout
  console.log('Test 5.1: Checkout');
  const checkoutRes = await makeRequest('/orders.checkout.mutate', 'POST', {
    json: {
      shippingAddress: testData.buyer.shippingAddress,
      paymentMethod: testData.buyer.paymentMethod,
    },
  });

  const checkoutSuccess = checkoutRes.success || checkoutRes.data?.result?.data?.success;
  logTest('Checkout API', checkoutSuccess, checkoutRes.data?.result?.error?.message);

  return checkoutRes.data?.result?.data;
}

async function testOrderTracking() {
  console.log('\n📍 PHASE 6: Testing Order Tracking\n');

  // Test 7: Get orders
  console.log('Test 6.1: Get Order History');
  const ordersRes = await makeRequest('/orders.list.query');

  const orders = ordersRes.data?.result?.data || [];
  const hasOrders = Array.isArray(orders) && orders.length > 0;
  logTest('Get orders API', hasOrders, `Found ${orders.length} orders`);

  if (hasOrders) {
    const order = orders[0];
    console.log(`\nTest 6.2: Get Order Details (Order #${order.id})`);
    
    const orderDetailRes = await makeRequest(`/orders.getById.query?input=${JSON.stringify({ id: order.id })}`);
    const hasDetails = orderDetailRes.success && orderDetailRes.data?.result?.data;
    logTest('Get order details API', hasDetails);
  }

  return orders;
}

async function testReviewSystem(orders) {
  console.log('\n⭐ PHASE 7: Testing Review System\n');

  if (!orders || orders.length === 0) {
    console.log('❌ No orders to review');
    return;
  }

  const order = orders[0];
  
  // Test 8: Submit review (only if order is delivered)
  if (order.status === 'delivered') {
    console.log('Test 7.1: Submit Review');
    const reviewRes = await makeRequest('/reviews.create.mutate', 'POST', {
      json: {
        orderId: order.id,
        productId: order.productId,
        rating: 5,
        comment: 'Produk sangat bagus dan sesuai deskripsi!',
      },
    });

    const reviewCreated = reviewRes.success || reviewRes.data?.result?.data?.success;
    logTest('Submit review API', reviewCreated, reviewRes.data?.result?.error?.message);
  } else {
    console.log(`⚠️  Order status is "${order.status}", not "delivered" - skipping review test`);
  }
}

async function testSellerWithdrawal() {
  console.log('\n💰 PHASE 8: Testing Seller Withdrawal\n');

  // Test 9: Request withdrawal
  console.log('Test 8.1: Request Withdrawal');
  const withdrawalRes = await makeRequest('/sellers.requestWithdrawal.mutate', 'POST', {
    json: {
      amount: 50000,
      bankAccount: testData.seller.bankAccount,
    },
  });

  const withdrawalRequested = withdrawalRes.success || withdrawalRes.data?.result?.data?.success;
  logTest('Request withdrawal API', withdrawalRequested, withdrawalRes.data?.result?.error?.message);
}

async function testAdminPanel() {
  console.log('\n👨‍💼 PHASE 9: Testing Admin Panel\n');

  // Test 10: Get all users (admin only)
  console.log('Test 9.1: Get Users (Admin)');
  const usersRes = await makeRequest('/admin.users.list.query');

  const hasUsers = usersRes.data?.result?.data && Array.isArray(usersRes.data.result.data);
  logTest('Get users API', hasUsers, `Found ${usersRes.data?.result?.data?.length || 0} users`);

  // Test 11: Get admin fee statistics
  console.log('Test 9.2: Get Admin Fee Statistics');
  const statsRes = await makeRequest('/admin.adminFeeStats.query');

  const hasStats = statsRes.data?.result?.data;
  logTest('Get admin fee stats API', hasStats);
}

// Main test execution
async function runAllTests() {
  console.log('🚀 CWS MANTAP - END-TO-END TESTING SUITE\n');
  console.log('='.repeat(60));

  try {
    // Phase 1: Seller Registration
    await testSellerRegistration();

    // Phase 2: Product Upload
    await testProductUpload();

    // Phase 3: Product Listing
    const products = await testProductListing();
    const productId = products[0]?.id;

    if (!productId) {
      console.log('\n❌ No products found - cannot continue testing');
      printSummary();
      process.exit(1);
    }

    // Phase 4: Shopping Cart
    const cartItems = await testShoppingCart(productId);

    // Phase 5: Checkout
    const order = await testCheckout(cartItems);

    // Phase 6: Order Tracking
    const orders = await testOrderTracking();

    // Phase 7: Review System
    await testReviewSystem(orders);

    // Phase 8: Seller Withdrawal
    await testSellerWithdrawal();

    // Phase 9: Admin Panel
    await testAdminPanel();

  } catch (error) {
    console.error('\n❌ Test execution error:', error.message);
    testResults.failed++;
    testResults.errors.push(`Test execution error: ${error.message}`);
  }

  printSummary();
}

function printSummary() {
  console.log('\n' + '='.repeat(60));
  console.log('\n📊 TEST SUMMARY\n');
  console.log(`✅ Passed: ${testResults.passed}`);
  console.log(`❌ Failed: ${testResults.failed}`);
  console.log(`📈 Total: ${testResults.passed + testResults.failed}`);
  console.log(`Success Rate: ${((testResults.passed / (testResults.passed + testResults.failed)) * 100).toFixed(2)}%`);

  if (testResults.errors.length > 0) {
    console.log('\n⚠️  Failed Tests:');
    testResults.errors.forEach((error, i) => {
      console.log(`  ${i + 1}. ${error}`);
    });
  }

  console.log('\n' + '='.repeat(60));
  console.log('\n🏁 Testing Complete!\n');
}

// Run tests
runAllTests().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
