import { useState, useContext } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import toast from "react-hot-toast";
import { AuthContext } from "../context/AuthContext.js";
import { register, emailLogin, googleLogin } from "../services/authService.js";

function LoginPage() {
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Already logged in — go to home
  if (user) {
    return <Navigate to="/" />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!email || !password) return toast.error("Please fill in all fields.");
    if (isSignUp && !name) return toast.error("Please enter your name.");
    if (password.length < 6)
      return toast.error("Password must be at least 6 characters.");

    setLoading(true);
    try {
      let result;
      if (isSignUp) {
        result = await register(name, email, password);
        toast.success("Account created successfully!");
      } else {
        result = await emailLogin(email, password);
        toast.success(`Welcome back, ${result.user.name}!`);
      }
      login(result.token, result.user);
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const result = await googleLogin(credentialResponse.credential);
      login(result.token, result.user);
      toast.success(`Welcome, ${result.user.name}!`);
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Google login failed. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        {/* Left Side - Branding */}
        <div className="login-branding">
          <div className="logo-container">
            <svg className="logo-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#d4a574" strokeWidth="2"/>
              <line x1="50" y1="10" x2="50" y2="30" stroke="#d4a574" strokeWidth="2"/>
              <line x1="50" y1="70" x2="50" y2="90" stroke="#d4a574" strokeWidth="2"/>
              <line x1="10" y1="50" x2="30" y2="50" stroke="#d4a574" strokeWidth="2"/>
              <line x1="70" y1="50" x2="90" y2="50" stroke="#d4a574" strokeWidth="2"/>
              <line x1="25" y1="25" x2="38" y2="38" stroke="#d4a574" strokeWidth="2"/>
              <line x1="62" y1="62" x2="75" y2="75" stroke="#d4a574" strokeWidth="2"/>
              <line x1="75" y1="25" x2="62" y2="38" stroke="#d4a574" strokeWidth="2"/>
              <line x1="38" y1="62" x2="25" y2="75" stroke="#d4a574" strokeWidth="2"/>
            </svg>
          </div>
          <h1 className="brand-name">Smart Code Translator</h1>
          <p className="brand-tagline">© Smart Code Translator 2024. All rights reserved.</p>
        </div>

        {/* Right Side - Form */}
        <div className="login-form-section">
          <div className="form-header">
            <h2 className="form-title">{isSignUp ? "Create Account" : "Login"}</h2>
            <button
              className="create-account-link"
              onClick={() => setIsSignUp(!isSignUp)}
            >
              {isSignUp ? "Already have an account?" : "Create an account"}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {isSignUp && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="login-input"
                />
              </div>
            )}
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="login-input"
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="login-input"
              />
            </div>

            {!isSignUp && (
              <div className="remember-forgot">
                <label>
                  <input type="checkbox" />
                  Remember me
                </label>
              </div>
            )}

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Please wait..." : isSignUp ? "Sign Up" : "Sign in"}
            </button>
          </form>

          <div className="divider">
            <span>or</span>
          </div>

          <div className="google-btn-wrapper">
            {googleClientId ? (
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => toast.error("Google login failed.")}
                theme="outline"
                shape="rectangular"
                size="large"
                text="continue_with"
                width="100%"
              />
            ) : (
              <p>Google sign-in is unavailable until `VITE_GOOGLE_CLIENT_ID` is configured.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
