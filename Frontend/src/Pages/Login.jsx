import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const [IsLoggedIn, setIsLoggedIn] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function Handler(e) {
    try {
      e.preventDefault();

      axios.defaults.withCredentials = true;

      if (IsLoggedIn) {
        const { data } = await axios.post(
          `http://localhost:3000/api/auth/login`,
          {
            email,
            password,
          },
        );

        if (data.success) {
          navigate("/");
          toast.success(data.message);
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(
          `http://localhost:3000/api/auth/register`,
          {
            username,
            email,
            password,
          },
        );

        if (data.success) {
          navigate("/");
          toast.success(data.message);
        } else {
          toast.error(data.message);
        }
      }
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <div className="login-box">
      <form onSubmit={Handler}>
        {IsLoggedIn ? <h1>Login</h1> : <h1>Sign Up</h1>}

        {!IsLoggedIn && (
          <input
            type="text"
            placeholder="Enter you username"
            onChange={(e) => {
              setUsername(e.target.value);
            }}
            value={username}
            required
          />
        )}
        <input
          type="email"
          placeholder="Enter you email"
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          value={email}
        />
        <input
          type="password"
          placeholder="Enter your password"
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          value={password}
          required
        />
        <button>Submit</button>

        {IsLoggedIn ? (
          <p>
            Don't have an account?{" "}
            <span
              onClick={() => {
                setIsLoggedIn(false);
              }}
            >
              Sign Up
            </span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span
              onClick={() => {
                setIsLoggedIn(true);
              }}
            >
              Login
            </span>
          </p>
        )}
      </form>
    </div>
  );
};

export default Login;
