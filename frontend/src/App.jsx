
import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'https://campusconnect-backend-i4zx.onrender.com/api/auth'

const products = [
  {
    id: 1,
    name: 'Engineering Mathematics',
    category: 'Books',
    price: 250,
    emoji: '📚',
    description: 'Engineering mathematics textbook for college students.'
  },
  {
    id: 2,
    name: 'Scientific Calculator',
    category: 'Electronics',
    price: 450,
    emoji: '🧮',
    description: 'Scientific calculator for engineering calculations.'
  },
  {
    id: 3,
    name: 'College Backpack',
    category: 'Accessories',
    price: 599,
    emoji: '🎒',
    description: 'A practical backpack for everyday college use.'
  },
  {
    id: 4,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 799,
    emoji: '🎧',
    description: 'Wireless headphones for music and online classes.'
  },
]

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [cart, setCart] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)

  const [showLogin, setShowLogin] = useState(false)
  const [isRegister, setIsRegister] = useState(false)
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('campusUser')) || null
    } catch {
      return null
    }
  })

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const totalPrice = cart.reduce(
    (total, product) => total + product.price,
    0
  )

  useEffect(() => {
    const token = localStorage.getItem('campusToken')

    if (!token) {
      localStorage.removeItem('campusUser')
      setUser(null)
    }
  }, [])

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'All' || product.category === category
    return matchesSearch && matchesCategory
  })

  const handleAccount = async (e) => {
    e.preventDefault()
    setMessage('')

    if (!email.trim() || !password) {
      setMessage('Please enter your email and password.')
      return
    }

    if (isRegister && !name.trim()) {
      setMessage('Please enter your full name.')
      return
    }

    if (isRegister && password.length < 8) {
      setMessage('Password must contain at least 8 characters.')
      return
    }

    setLoading(true)

    try {
      const endpoint = isRegister ? 'register' : 'login'

      const requestBody = isRegister
        ? {
            fullName: name.trim(),
            email: email.trim(),
            password
          }
        : {
            email: email.trim(),
            password
          }

      const response = await fetch(`${API_URL}/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong.')
      }

      if (!data.token && !isRegister) {
        throw new Error('Login token was not received.')
      }

      if (data.token) {
        localStorage.setItem('campusToken', data.token)
      }

      const loggedInUser = {
        name: data.user.fullName,
        email: data.user.email
      }

      localStorage.setItem('campusUser', JSON.stringify(loggedInUser))
      setUser(loggedInUser)

      setMessage('')
      setShowLogin(false)
      setName('')
      setEmail('')
      setPassword('')

      alert(
        isRegister
          ? 'Registration successful! Your account has been saved.'
          : 'Login successful! Welcome back.'
      )

    } catch (error) {
      setMessage(error.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('campusToken')
    localStorage.removeItem('campusUser')
    setUser(null)
    alert('You have logged out successfully.')
  }

  return (
    <div className="app">

      <header className="navbar">
        <h2>Campus<span>Connect</span></h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#products" onClick={() => setSelectedProduct(null)}>Marketplace</a>
          <a href="#cart">Cart ({cart.length})</a>
          <a href="#about">About</a>
        </nav>

        {user ? (
          <div className="account-area">
            <span>Hi, {user.name}</span>
            <button className="login-btn" onClick={logout}>Logout</button>
          </div>
        ) : (
          <button
            className="login-btn"
            onClick={() => {
              setShowLogin(true)
              setIsRegister(false)
              setMessage('')
            }}
          >
            Login
          </button>
        )}
      </header>

      <section className="hero" id="home">
        <div>
          <p className="tagline">YOUR CAMPUS. YOUR MARKETPLACE.</p>
          <h1>Buy, Sell & Connect<br />With Your Campus.</h1>
          <p>Discover affordable books, electronics and college essentials from fellow students.</p>
          <a href="#products" className="shop-btn">Explore Marketplace →</a>
        </div>
        <div className="hero-icon">🎓</div>
      </section>

      <main className="marketplace" id="products">

        {selectedProduct ? (
          <section className="product-details">
            <button className="back-btn" onClick={() => setSelectedProduct(null)}>
              ← Back to Marketplace
            </button>

            <div className="details-content">
              <div className="details-image">{selectedProduct.emoji}</div>

              <div className="details-info">
                <p>{selectedProduct.category}</p>
                <h2>{selectedProduct.name}</h2>
                <h3>₹{selectedProduct.price}</h3>
                <p>{selectedProduct.description}</p>

                <button
                  className="buy-btn"
                  onClick={() => setCart([...cart, selectedProduct])}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </section>
        ) : (
          <>
            <h2>Explore Marketplace</h2>
            <p>Find everything you need for college life.</p>

            <input
              className="search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="categories">
              {['All', 'Books', 'Electronics', 'Accessories'].map((item) => (
                <button
                  key={item}
                  className={category === item ? 'active' : ''}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="products">
              {filteredProducts.map((product) => (
                <div className="product-card" key={product.id}>
                  <div className="product-image">{product.emoji}</div>
                  <p>{product.category}</p>
                  <h3>{product.name}</h3>
                  <h3>₹{product.price}</h3>

                  <button
                    className="buy-btn"
                    onClick={() => setSelectedProduct(product)}
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && <p>No products found.</p>}
          </>
        )}

        <section className="cart-section" id="cart">
          <h2>🛒 Your Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty. Start shopping!</p>
          ) : (
            <>
              {cart.map((product, index) => (
                <div className="cart-item" key={index}>
                  <span>{product.emoji} {product.name}</span>
                  <span>₹{product.price}</span>
                  <button onClick={() =>
                    setCart(cart.filter((_, i) => i !== index))
                  }>
                    Remove
                  </button>
                </div>
              ))}
              <h3>Total: ₹{totalPrice}</h3>
            </>
          )}
        </section>

      </main>

      <footer id="about">
        <h2>CampusConnect</h2>
        <p>Connecting students through smarter campus shopping.</p>
        <p>© 2026 CampusConnect. All rights reserved.</p>
      </footer>

      {showLogin && (
        <div className="modal-overlay">
          <div className="auth-box">
            <button
              className="close-btn"
              onClick={() => setShowLogin(false)}
            >
              ×
            </button>

            <h2>{isRegister ? 'Create Student Account' : 'Welcome Back!'}</h2>
            <p>{isRegister ? 'Join the CampusConnect community.' : 'Login to your account.'}</p>

            <form onSubmit={handleAccount}>
              {isRegister && (
                <input
                  type="text"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              )}

              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={isRegister ? 8 : 1}
                required
              />

              {message && <p className="error-message">{message}</p>}

              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? 'Please wait...' : (isRegister ? 'Register' : 'Login')}
              </button>
            </form>

            <p className="switch-auth">
              {isRegister ? 'Already have an account?' : "Don't have an account?"}
              <button onClick={() => {
                setIsRegister(!isRegister)
                setMessage('')
              }}>
                {isRegister ? 'Login' : 'Register'}
              </button>
            </p>
          </div>
        </div>
      )}

    </div>
  )
}

export default App
