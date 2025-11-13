import React, { useState, useEffect, useRef, createContext, useContext } from "react";
import { apiLoginOrRegister, apiLogout, apiGetFoodPosts, apiAddFoodPost, apiClaimFood } from './api';



// Contexts for Auth and FoodPosts
const AuthContext = createContext();
const FoodPostsContext = createContext();

function useAuth() {
  return useContext(AuthContext);
}
function useFoodPosts() {
  return useContext(FoodPostsContext);
}

// Fancy bubble background generator
function AnimatedBackground() {
  const bubbles = Array.from({ length: 18 }, (_, i) => ({
    left: `${Math.random() * 98}%`,
    size: 40 + Math.random() * 120,
    dur: 8 + Math.random() * 14,
    delay: Math.random() * 7,
    opacity: 0.16 + Math.random() * 0.22,
    color: `hsl(${90 + Math.random()*200}, 88%, 90%)`,
    key: i,
  }));
  return (
    <div className="bg-bubbles">
      {bubbles.map(b => (
        <span
          key={b.key}
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
            opacity: b.opacity,
            background: b.color,
          }}
        />
      ))}
    </div>
  );
}

function App() {
  // State
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });
  const [foodPosts, setFoodPosts] = useState([]);
  const [page, setPage] = useState(user ? "home" : "login");
  const [showChat, setShowChat] = useState(false);

 const loadFoodPosts = async () => {
    try {
      const posts = await apiGetFoodPosts();
      setFoodPosts(posts);
    } catch (err) {
      setFoodPosts([]);
    }
  };

  const login = async (formData) => {
    try {
      const backendUser = await apiLoginOrRegister(formData);
      setUser(backendUser);
      localStorage.setItem('user', JSON.stringify(backendUser));
      setPage('home');
      loadFoodPosts();
    } catch (err) {
      alert(err.response?.data?.error || "Login/Register failed!");
    }
  };

  const logout = async () => {
    await apiLogout();
    setUser(null);
    localStorage.removeItem('user');
    setPage('login');
    setFoodPosts([]);
  };

  const addFoodPost = async (post) => {
    try {
      await apiAddFoodPost(post);
      loadFoodPosts();
    } catch (err) {
      alert("Failed to add food post");
    }
  };

  const claimFood = async (id) => {
    try {
      await apiClaimFood(id);
      loadFoodPosts();
    } catch (err) {
      alert("Failed to claim food item");
    }
  };

  React.useEffect(() => {
    if (user) {
      loadFoodPosts();
    }
  }, [user, page]);

  // Animated and glassy styles
  const styles = `
    /* Animated Bubbles */
    .bg-bubbles {
      pointer-events:none;z-index:0;position:fixed;top:0;left:0;width:100vw;height:100vh;overflow:hidden;
    }
    .bg-bubbles span {
      position:absolute;bottom:-120px;border-radius:50%;
      animation:bubbleUp linear infinite;
      filter: blur(1.6px);
      transition: opacity 0.4s;
    }
    @keyframes bubbleUp {
      0% {transform:translateY(0) scale(1);}
      100% {transform:translateY(-100vh) scale(1.14);}
    }

   
    body {
      margin: 0; font-family: 'Poppins', Arial, sans-serif;
      min-height:100vh;
      background: linear-gradient(120deg,#9fffe1,#b7bbfa 100%,#fff 120%);
      color: #24292f;
      letter-spacing: 0.01em;
    }
    .app-glass {
      position:relative;
      min-height: 85vh;
      margin: 38px auto;
      max-width: 480px;
      box-shadow: 0 16px 60px #04af8460;
      border-radius: 26px;
      background: rgba(255,255,255,0.68);
      padding: 32px 28px 24px 28px;
      z-index: 2;
      backdrop-filter: blur(7.5px);
      border: 1.5px solid rgba(150,220,255,0.22);
      animation: glassFadein 1.2s cubic-bezier(.4,1.6,.8,1);
    }
    @keyframes glassFadein {
      0% { opacity:0; transform: scale(1.025) translateY(60px);}
      100% { opacity:1; transform: scale(1) translateY(0);}
    }
    header {
      font-family: 'Pacifico',cursive; font-size: 2.3em;
      color: #17a081; letter-spacing: 0.035em;
      display: flex; align-items:center; justify-content: space-between;
      margin-bottom: 20px;
      user-select: none;
    }
    .brand-dot {
      width: 0.65em; height: 0.65em; background:#2ae59c;
      border-radius: 50%; display: inline-block; margin-right: 0.14em; vertical-align:middle;
      box-shadow:0 0 12px #13e88170;
    }
    .fancy-btn {
      background: linear-gradient(90deg,#38d39f,#5b86e5); color: #fff;
      box-shadow: 0 4px 24px #59d5cb50;
      border:none; padding: 13px 34px; font-size: 1.17em; border-radius: 34px; font-weight:600;
      transition: .22s; cursor:pointer; margin-bottom:9px;
      filter:drop-shadow(0 4px 2px #12cfa133);
      outline:none;
      position:relative; overflow:hidden;
    }
    .fancy-btn:after {
      content:"";position:absolute;bottom:-2px;left:50%;width:0;height:3px;background:#b8fdfb;
      transition:.32s;z-index:0;
    }
    .fancy-btn:hover,.fancy-btn:focus {
      background: linear-gradient(90deg,#18be94,#8093ff);
      letter-spacing:0.025em;transform:translateY(-1.5px) scale(1.022);
    }
    .fancy-btn:active:after {
      width:80%;left:10%;background:#b8fdfb;
    }
    input,select,textarea {
      padding: 0.87em 1em;
      margin-bottom: 13px;
      width: 100%;
      border: 1.4px solid #bfe0ff;
      border-radius: 12px;
      font-size: 1.09em;
      background: rgba(255,255,255,0.97);
      transition: border .29s, box-shadow .32s;
    }
    input:focus,select:focus,textarea:focus {
      outline: none;
      border: 1.8px solid #3fa98c;
      box-shadow: 0 0 8px #42ffdc85;
    }
    .form-label { font-weight:600; color:#59cba8; margin-bottom:7px; }
    .food-post {
      border: 1px solid #e1e9f4;
      padding: 16px 17px 8px 17px;
      border-radius: 13px;
      box-shadow: 0 3px 20px #71f6c810;
      background: rgba(255,255,255,0.96);
      margin-bottom: 22px;
      animation: fadeInPost 1.1s;
    }
    @keyframes fadeInPost {
      from { opacity: 0; transform: scale(1.01) translateY(40px);}
      to { opacity: 1; transform: scale(1) translateY(0);}
    }
    .status-label { font-weight: 600; }
    .status-available { color: #25b278; }
    .status-claimed { color: #fbc02d;}
    .navBar {
      display: flex; gap: 11px; justify-content:center;
      margin: 24px 0 10px 0; flex-wrap:wrap;
    }
    .navBar button {
      border:none;background:rgba(68,201,178,0.10);color:#29a68c;font-weight:600;
      border-radius:15px;padding:10px 22px;font-size:1.02em;cursor:pointer;
      margin-bottom:7px;transition:all .26s;
    }
    .navBar .active, .navBar button:hover {
      background: linear-gradient(92deg,#17da83 38%, #b1dff9 100%);
      color:#273d3c;box-shadow:0 2px 8px #42ffdc4c;font-weight:700;
    }
    .chat-toggle {
      position: fixed; bottom: 28px; right: 28px; z-index: 1999;
      background: linear-gradient(60deg,#59cba8, #8fdce7 70%);
      color: #fff; border: none; border-radius: 60px;
      padding: 18px 22px; box-shadow: 0 7px 22px #44cfc728;
      font-weight:600;font-size:1.2em; cursor:pointer; 
      transition:transform .25s, box-shadow .19s;
    }
    .chat-toggle:hover{ transform:translateY(-2px) scale(1.08);}
    .chat-container {
      position: fixed; bottom: 100px; right: 38px; 
      width: 292px; background: #fff; border-radius: 22px;
      box-shadow: 0 11px 32px #12cfa170;
      overflow-y: auto; padding: 12px;
      z-index: 2000; animation: fadeInChat .85s cubic-bezier(.4,1.2,.8,1);
    }
    @keyframes fadeInChat { from{opacity:0;transform:translateY(25px);} to{opacity:1;transform:translateY(0);} }
    .chat-message {
      margin-bottom: 13px; border-radius: 12px; padding: 10px 15px;
      font-size: 1.08em; background: #f7f6ff; color:#276158; 
      box-shadow: 0 2px 8px #29e1d710;
      max-width:88%;
      animation: fadeInMsg .47s;
    }
    @keyframes fadeInMsg { from{opacity:0;transform:scale(.97);} to{opacity:1;transform:scale(1);} }
    .chat-message.bot {
      background:linear-gradient(89deg,#e5fff8 65%,#f7f6ff 100%);
      color:#18846c;font-weight:500;
    }
    .chat-input {
      width: 100%; padding: 13px;
      font-size: 1em;
      border-radius: 22px; border: 1.3px solid #b9e9e3;
      margin-top: 10px;
      box-sizing: border-box;
      background: #f9fdfc;
    }
  `;

  // Simple chatbot inline logic
function RecommendationBox() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([
    { text: "👋 Hi! I'm your recommendation assistant. What can I help you with?", bot: true },
  ]);
  const [loading, setLoading] = useState(false);

  const getRecommendations = async () => {
    if (!query.trim()) return;

    const userMsg = { text: query, bot: false };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5000/api/recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
        credentials: "include",
      });
      const data = await res.json();

      if (data.recommendations) {
        const botReply = {
          text: data.recommendations.join("\n• "),
          bot: true,
        };
        setMessages(prev => [...prev, botReply]);
      } else {
        setMessages(prev => [...prev, { text: "No recommendations found.", bot: true }]);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { text: "⚠️ Error fetching recommendations.", bot: true }]);
    }

    setQuery("");
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading) getRecommendations();
  };

  return (
    <div style={recommendationStyles.container}>
      <div style={recommendationStyles.chatWindow}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              ...recommendationStyles.message,
              alignSelf: msg.bot ? "flex-start" : "flex-end",
              backgroundColor: msg.bot ? "#f1f1f1" : "#0078ff",
              color: msg.bot ? "#000" : "#fff",
            }}
          >
            {msg.text}
          </div>
        ))}
        {loading && (
          <div style={{ ...recommendationStyles.message, backgroundColor: "#f1f1f1" }}>
            💬 Thinking...
          </div>
        )}
      </div>

      <div style={recommendationStyles.inputBox}>
        <input
          type="text"
          placeholder="Ask for recommendations..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          style={recommendationStyles.input}
        />
        <button
          onClick={getRecommendations}
          disabled={loading}
          style={recommendationStyles.button}
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}

const recommendationStyles = {
  container: {
    width: "100%",
    maxWidth: "600px",
    margin: "2rem auto",
    display: "flex",
    flexDirection: "column",
    height: "70vh",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
  },
  chatWindow: {
    flex: 1,
    padding: "1rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    overflowY: "auto",
    scrollBehavior: "smooth",
    backgroundColor: "#fafafa",
  },
  message: {
    padding: "0.75rem 1rem",
    borderRadius: "20px",
    maxWidth: "80%",
    whiteSpace: "pre-wrap",
    wordWrap: "break-word",
    lineHeight: "1.4",
  },
  inputBox: {
    display: "flex",
    borderTop: "1px solid #ddd",
    padding: "0.5rem",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    padding: "0.75rem 1rem",
    border: "1px solid #ccc",
    borderRadius: "20px",
    outline: "none",
    fontSize: "1rem",
  },
  button: {
    marginLeft: "0.5rem",
    padding: "0.75rem 1.5rem",
    borderRadius: "20px",
    border: "none",
    backgroundColor: "#0078ff",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s ease",
  },
};


  // Login page
  function LoginPage() {
  // Add a state to toggle between login and register views
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'restaurant', organization: '' });
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.email || !form.password || (isRegister && !form.name) || (form.role === 'ngo' && !form.organization)) {
      setError('Please fill all required fields');
      return;
    }
    setError('');
    try {
      const endpoint = isRegister 
  ? "http://127.0.0.1:5000/api/auth/register" 
  : "http://127.0.0.1:5000/api/auth/login";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        credentials: "include"
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed");
      }
      const user = await res.json();
      setUser(user);
      localStorage.setItem('user', JSON.stringify(user));
      setPage('home');
      loadFoodPosts(); 
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h2>Welcome to <span className="brand-dot" />Surplus2Serve</h2>
      <p style={{cursor: 'pointer', color: '#17a081', fontWeight: 600}} onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? "Already have an account? Login" : "New user? Register"}
      </p>
      {error && <p style={{ color: '#ca2875', fontWeight: 600, fontSize: '1.07em' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ marginTop: 8 }}>
        {isRegister && <>
          <div className="form-label">Name</div>
          <input
            placeholder="Type your name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required={isRegister}
          />
        </>}
        <div className="form-label">Email</div>
        <input
          placeholder="Type your email"
          value={form.email}
          type="email"
          onChange={e => setForm({ ...form, email: e.target.value })}
          required
        />
        <div className="form-label">Password</div>
        <input
          placeholder="Type your password"
          value={form.password}
          type="password"
          onChange={e => setForm({ ...form, password: e.target.value })}
          required
        />
        <div className="form-label">Role</div>
        <select
          value={form.role}
          onChange={e => setForm({ ...form, role: e.target.value })}
          required
        >
          <option value="restaurant">Restaurant</option>
          <option value="ngo">NGO</option>
          <option value="volunteer">Volunteer</option>
        </select>
        {form.role === 'ngo' && (
          <>
            <div className="form-label">Organization Name</div>
            <input
              placeholder="Organization Name"
              value={form.organization}
              onChange={e => setForm({ ...form, organization: e.target.value })}
              required={isRegister && form.role === 'ngo'}
            />
          </>
        )}
        <button className="fancy-btn" type="submit">{isRegister ? "Register" : "Login"}</button>
      </form>
    </div>
  );
}


  // Home page
  function HomePage() {
    return (
      <div>
        <h2 style={{marginBottom: 0}}>Welcome, <span style={{color:'#08af8a'}}>{user?.name}</span>!</h2>
        <div style={{fontSize:'1.13em',marginBottom:14}}>
          Your role: <b style={{color:'#543'}}>{user?.role}</b>
        </div>
        <button className="fancy-btn" style={{background:"#47be8f"}} onClick={logout}>Logout</button>
      </div>
    );
  }

  // Food Posting page
  function FoodPostingPage() {
    const [form, setForm] = useState({
      food: '', quantity: '', location: '', description: '',
      allergens: '', expiryTime: '', category: ''
    });
    const [msg, setMsg] = useState('');

    const categories = ['Main Course', 'Appetizers', 'Desserts', 'Beverages', 'Salads', 'Soups', 'Bread & Bakery', 'Other'];
    const expiryOptions = ['1 hour','2 hours','3 hours','4 hours','6 hours','8 hours','12 hours','24 hours'];

    function submitPost(e) {
      e.preventDefault();
      if(!form.food || !form.quantity || !form.location) {
        setMsg('Please fill required fields: Food, Quantity, Location');
        return;
      }
      addFoodPost(form);
      setMsg('🎉 Food posted successfully!');
      setTimeout(()=>setMsg(''),2000);
      setForm({food:'', quantity:'', location:'', description:'', allergens:'', expiryTime:'', category:''});
    }

    return (
      <div>
        <h2 style={{marginTop:'2px'}}>Post Surplus Food</h2>
        {msg && <p style={{color: '#27a77a', marginBottom:8, fontWeight:600, fontSize:'1.11em'}}>{msg}</p>}
        <form onSubmit={submitPost}>
          <div className="form-label">Food Item</div>
          <input placeholder="Food Item" value={form.food} onChange={e => setForm({...form, food: e.target.value})} required />
          <div className="form-label">Category</div>
          <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
            <option value="">Select Category</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          <div className="form-label">Quantity</div>
          <input placeholder="Quantity" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} required />
          <div className="form-label">Expires In</div>
          <select value={form.expiryTime} onChange={e => setForm({...form, expiryTime: e.target.value})}>
            <option value="">Expires in</option>
            {expiryOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
          <div className="form-label">Location</div>
          <input placeholder="Location" value={form.location} onChange={e => setForm({...form, location: e.target.value})} required />
          <div className="form-label">Description</div>
          <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
          <div className="form-label">Allergens / Dietary Info</div>
          <input placeholder="Allergens / Dietary Info" value={form.allergens} onChange={e => setForm({...form, allergens: e.target.value})} />
          <button className="fancy-btn" type="submit">Post Food</button>
        </form>
      </div>
    );
  }

  // Available food
  function AvailableFoodPage() {
    return (
      <div>
        <h2 style={{marginTop:'4px'}}>Available Food</h2>
        <div>
        {!foodPosts.length && <p>No food posts available</p>}
        {foodPosts.map(post => (
          <div key={post.id} className="food-post">
            <b>{post.food}</b> ({post.category}) - {post.quantity} - <i>{post.location}</i>
            <br />
            Status:
            <span className={`status-label status-${post.status}`}> {post.status}</span>
            {post.status === 'available' && user?.role !== 'restaurant' && (
              <button className="fancy-btn" style={{padding:"5px 23px",fontSize:"1em"}} onClick={() => claimFood(post.id)}>Claim</button>
            )}
          </div>
        ))}
        </div>
      </div>
    );
  }

  // Delivery tracking page placeholder
  function DeliveryTrackingPage() {
    return (
      <div>
        <h2>Delivery Tracking</h2>
        <p style={{color:'#3fb8c7',fontWeight:'600',marginTop:18}}>Feature coming soon...</p>
      </div>
    );
  }

  // Modern Navigation bar
  function Navigation() {
    if(!user) return null;
    const navs = [
      { label: 'Home', page: 'home' },
      ...(user.role === 'restaurant' ? [{ label: 'Post Food', page: 'foodposting' }] : []),
      { label: 'Available Food', page: 'availablefood' },
      { label: 'Delivery Tracking', page: 'deliverytracking' },
      { label: 'Logout', action: logout }
    ];
    return (
      <div className="navBar">
        {navs.map(({label, page: pg, action}) => (
          <button
            key={label}
            className={pg === page ? 'active' : ''}
            onClick={() => action ? action() : setPage(pg)}
          >
            {label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div>
      <style>{styles}</style>
      <AnimatedBackground />
      <div className="app-glass">
        <header>
          <span><span className="brand-dot"/>Surplus2Serve</span>
        </header>

        <Navigation />

        <AuthContext.Provider value={{user, login, logout}}>
          <FoodPostsContext.Provider value={{foodPosts, addFoodPost, claimFood}}>

            {page === 'login' && <LoginPage />}
            {page === 'home' && <HomePage />}
            {page === 'foodposting' && user?.role === 'restaurant' && <FoodPostingPage />}
            {page === 'availablefood' && <AvailableFoodPage />}
            {page === 'deliverytracking' && <DeliveryTrackingPage />}

          </FoodPostsContext.Provider>
        </AuthContext.Provider>
      </div>

      <button className="chat-toggle" onClick={() => setShowChat(!showChat)}>
        {showChat ? 'Close Chat' : '💬 Chat'}
      </button>
      {showChat && <RecommendationBox />}

    </div>
  );
}

export default App; 
