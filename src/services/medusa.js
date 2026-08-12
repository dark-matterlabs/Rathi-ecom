// rathi — Medusa Service Layer
// Auth → Real Medusa v2 API | Products/Cart → Local (upgradeable)

const MEDUSA_BACKEND_URL = import.meta.env.VITE_MEDUSA_BACKEND_URL || 'http://localhost:9000'

// ── Helpers ─────────────────────────────────────────────────────────────────

async function apiCall(path, options = {}) {
  const token = localStorage.getItem('seelai_token')
  const res = await fetch(`${MEDUSA_BACKEND_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data?.message || data?.type || `API Error ${res.status}`)
  return data
}

// ── Seed Products (local, matching seeded DB images) ────────────────────────

const PRODUCTS = [
  {
    id: 'prod_banarasi_01',
    title: 'Varanasi Gold Zari Banarasi Saree',
    subtitle: 'Pure Katan Silk with Royal Brocade',
    description: 'Indulge in the regal heritage of Varanasi. Handcrafted by master weavers, this crimson red saree is woven from pure Katan silk and features exquisite gold zari (brocade) work. Designed for occasions that demand sheer elegance.',
    price: 24500,
    category: 'Sarees',
    images: ['/images/banarasi_saree.png'],
    details: { fabric: '100% Pure Katan Silk', work: 'Handwoven Gold Zari Brocade', length: '5.5 meters with 0.8 meter blouse piece', origin: 'Varanasi, India', care: 'Dry clean only' },
    story: 'Woven over a span of 18 days, the patterns on this saree draw inspiration from the Mughal architecture of northern India.'
  },
  {
    id: 'prod_chikankari_02',
    title: 'Ivory Chikankari Georgette Kurta Set',
    subtitle: 'Lucknowi Hand-Embroidered Kurta & Palazzo',
    description: 'A symphony of elegance and comfort. This pastel ivory kurta set features intricate hand-embroidered Chikankari motifs in fine white thread, complemented by delicate Mukaish (gold dot) work.',
    price: 12800,
    category: 'Kurtas',
    images: ['/images/chikankari_anarkali.png'],
    details: { fabric: 'Premium Faux Georgette', work: 'Hand Chikankari Embroidery with Mukaish details', length: 'Knee-length kurta with matching palazzo', origin: 'Lucknow, India', care: 'Gentle hand wash or dry clean' },
    story: 'Our artisans spend up to 4 weeks completing the delicate shadow work and French knots on each piece.'
  },
  {
    id: 'prod_chanderi_03',
    title: 'Pastel Pink Chanderi Silk Saree',
    subtitle: 'Sheer Elegance with Gold Boota',
    description: 'Exude understated grace in this pastel pink Chanderi silk saree. Renowned for its lightweight feel and sheer texture, adorned with handwoven gold zari bootas and a delicate gold border.',
    price: 16200,
    category: 'Sarees',
    images: ['/images/chanderi_saree.png'],
    details: { fabric: 'Chanderi Silk-Cotton Blend', work: 'Handwoven Gold Zari Boota & Borders', length: '5.5 meters with blouse piece', origin: 'Chanderi, Madhya Pradesh', care: 'Dry clean only' },
    story: 'Favored by royals since the 11th century, Chanderi fabric is legendary for its gossamer-like transparency.'
  },
  {
    id: 'prod_kurta_04',
    title: 'Emerald Silk Jamawar Kurta',
    subtitle: 'Luxurious Raw Silk Kurta for Men',
    description: 'Celebrate heritage with our signature men\'s kurta. Crafted from high-density raw silk in a rich emerald tone, featuring a tailored mandarin collar and subtle self-textured Jamawar patterns.',
    price: 9500,
    category: 'Kurtas',
    images: ['/images/silk_kurta.png'],
    details: { fabric: 'Pure Raw Silk', work: 'Self-woven Jamawar texture and hand-stitched collar', length: 'Mid-thigh length with side slits', origin: 'Bhagalpur, India', care: 'Dry clean only' },
    story: 'Woven in Bhagalpur, this rich emerald kurta incorporates traditional styling with a modern slim silhouette.'
  }
]

// ── Seed Reviews ─────────────────────────────────────────────────────────────

const DEFAULT_REVIEWS = [
  { id: 'rev_01', author: 'Priyanka Sharma', rating: 5, title: 'Absolute Masterpiece!', body: 'I ordered the Varanasi Gold Zari Saree for my wedding reception, and I was speechless. The gold zari brocade is incredibly detailed, and the Katan silk drapes so gracefully. Truly heirloom couture!', date: '2026-06-12T14:32:00Z', verified: true },
  { id: 'rev_02', author: 'Rohan Verma', rating: 5, title: 'Top-tier Craftsmanship', body: 'Got the Emerald Silk Kurta. The fit is perfect, and the raw silk has that distinct rich texture. The mandarin collar detailing is very neat. Excellent packing too.', date: '2026-06-08T09:15:00Z', verified: true },
  { id: 'rev_03', author: 'Ananya Iyer', rating: 4, title: 'Exquisite Lucknowi embroidery', body: 'The Ivory Chikankari set is extremely lightweight and breathable. The shadow embroidery is highly intricate. Deducted 1 star because delivery took a couple of extra days, but the craft is stellar.', date: '2026-06-02T11:45:00Z', verified: true },
  { id: 'rev_04', author: 'Aditi Rao', rating: 5, title: 'Elegant Chanderi Saree', body: 'The pastel pink Chanderi is sheer poetry. The transparency is sophisticated and the gold boota catches the morning light beautifully. It feels like wearing history!', date: '2026-05-28T16:20:00Z', verified: true }
]

// ── Auth ─────────────────────────────────────────────────────────────────────

export const medusa = {

  // Register new customer
  register: async ({ email, password, firstName, lastName }) => {
    // Step 1: Create auth identity (get JWT token)
    const authRes = await apiCall('/auth/customer/emailpass/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    const token = authRes.token
    localStorage.setItem('seelai_token', token)

    // Step 2: Create customer profile linked to the auth identity
    const customerRes = await apiCall('/store/customers', {
      method: 'POST',
      body: JSON.stringify({ email, first_name: firstName, last_name: lastName }),
      headers: { Authorization: `Bearer ${token}` },
    })

    const user = {
      id: customerRes.customer.id,
      email: customerRes.customer.email,
      firstName: customerRes.customer.first_name,
      lastName: customerRes.customer.last_name,
    }
    localStorage.setItem('seelai_user', JSON.stringify(user))
    // Email is fired automatically by Medusa's customer.created subscriber
    return { success: true, user }
  },

  // Login existing customer
  login: async ({ email, password }) => {
    // Step 1: Authenticate → get token
    const authRes = await apiCall('/auth/customer/emailpass', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    const token = authRes.token
    localStorage.setItem('seelai_token', token)

    // Step 2: Fetch customer profile
    const customerRes = await apiCall('/store/customers/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
    const user = {
      id: customerRes.customer.id,
      email: customerRes.customer.email,
      firstName: customerRes.customer.first_name,
      lastName: customerRes.customer.last_name,
    }
    localStorage.setItem('seelai_user', JSON.stringify(user))

    // Step 3: Fire login alert email (non-blocking)
    fetch(`${MEDUSA_BACKEND_URL}/store/auth/login-notify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    }).catch(() => {}) // Silently ignore if it fails

    return { success: true, user }
  },

  // Get current user from localStorage
  getCurrentUser: () => {
    const user = localStorage.getItem('seelai_user')
    return user ? JSON.parse(user) : null
  },

  // Logout
  logout: () => {
    localStorage.removeItem('seelai_user')
    localStorage.removeItem('seelai_token')
  },

  // ── Products (local catalog) ─────────────────────────────────────────────

  getProducts: async (category = null) => {
    await new Promise(r => setTimeout(r, 300))
    if (category && category !== 'All') {
      return PRODUCTS.filter(p => p.category.toLowerCase() === category.toLowerCase())
    }
    return PRODUCTS
  },

  getProduct: async (id) => {
    await new Promise(r => setTimeout(r, 200))
    const product = PRODUCTS.find(p => p.id === id)
    if (!product) throw new Error('Product not found')
    return product
  },

  // ── Cart (localStorage) ──────────────────────────────────────────────────

  getCart: () => {
    const cart = localStorage.getItem('seelai_cart')
    return cart ? JSON.parse(cart) : { items: [], total: 0 }
  },

  saveCart: (cart) => {
    localStorage.setItem('seelai_cart', JSON.stringify(cart))
  },

  addToCart: async (product, quantity = 1, size = 'M') => {
    await new Promise(r => setTimeout(r, 200))
    const cart = medusa.getCart()
    const existingIndex = cart.items.findIndex(
      item => item.product.id === product.id && item.size === size
    )
    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += quantity
    } else {
      cart.items.push({ product, quantity, size })
    }
    cart.total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    medusa.saveCart(cart)
    return cart
  },

  updateCartQuantity: async (productId, size, quantity) => {
    await new Promise(r => setTimeout(r, 150))
    const cart = medusa.getCart()
    const index = cart.items.findIndex(
      item => item.product.id === productId && item.size === size
    )
    if (index > -1) {
      if (quantity <= 0) cart.items.splice(index, 1)
      else cart.items[index].quantity = quantity
    }
    cart.total = cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    medusa.saveCart(cart)
    return cart
  },

  // ── Orders (localStorage — upgrade to Medusa API after payment setup) ─────

  createOrder: async (shippingDetails, paymentDetails) => {
    await new Promise(r => setTimeout(r, 800))
    const cart = medusa.getCart()
    if (cart.items.length === 0) throw new Error('Cart is empty')

    const order = {
      id: 'ord_' + Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      items: [...cart.items],
      total: cart.total,
      shipping: shippingDetails,
      payment: paymentDetails,
      status: 'Processing',
    }

    // Persist to localStorage
    const orders = localStorage.getItem('seelai_orders')
    const orderList = orders ? JSON.parse(orders) : []
    orderList.unshift(order)
    localStorage.setItem('seelai_orders', JSON.stringify(orderList))

    // Send order confirmation email via backend (non-blocking)
    const user = medusa.getCurrentUser()
    if (user?.email) {
      fetch(`${MEDUSA_BACKEND_URL}/store/orders/notify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('seelai_token')}` },
        body: JSON.stringify({ orderId: order.id, email: user.email, items: order.items, total: order.total }),
      }).catch(() => {})
    }

    medusa.saveCart({ items: [], total: 0 })
    return order
  },

  getOrders: async () => {
    await new Promise(r => setTimeout(r, 300))
    const orders = localStorage.getItem('seelai_orders')
    return orders ? JSON.parse(orders) : []
  },

  // ── Reviews ──────────────────────────────────────────────────────────────

  getReviews: async () => {
    await new Promise(r => setTimeout(r, 200))
    const local = localStorage.getItem('seelai_reviews')
    if (!local) {
      localStorage.setItem('seelai_reviews', JSON.stringify(DEFAULT_REVIEWS))
      return DEFAULT_REVIEWS
    }
    return JSON.parse(local)
  },

  addReview: async (reviewData) => {
    await new Promise(r => setTimeout(r, 500))
    const reviews = await medusa.getReviews()
    const newReview = {
      id: 'rev_' + Math.random().toString(36).substr(2, 9),
      author: reviewData.author || 'Anonymous Guest',
      rating: Number(reviewData.rating) || 5,
      title: reviewData.title || 'Gorgeous Craft',
      body: reviewData.body || '',
      date: new Date().toISOString(),
      verified: true,
    }
    reviews.unshift(newReview)
    localStorage.setItem('seelai_reviews', JSON.stringify(reviews))
    return newReview
  },

  // ── OTP helpers (kept for backwards compat) ───────────────────────────────
  sendOTP: async () => {
    await new Promise(r => setTimeout(r, 400))
    return { success: true }
  },

  verifyOTP: async (identifier, otp) => {
    await new Promise(r => setTimeout(r, 400))
    if (otp !== '123456') {
      return { success: false, error: 'Invalid OTP. Please use 123456.' }
    }

    const normalizedIdentifier = String(identifier).trim()
    const user = {
      id: 'guest_' + Math.random().toString(36).substr(2, 9),
      email: normalizedIdentifier.includes('@') ? normalizedIdentifier : '',
      phone: normalizedIdentifier.includes('@') ? '' : normalizedIdentifier,
      firstName: normalizedIdentifier.split('@')[0] || 'Guest',
      lastName: '',
    }

    localStorage.setItem('seelai_user', JSON.stringify(user))
    localStorage.setItem('seelai_token', 'local_otp_session')
    return { success: true, user }
  },
}
