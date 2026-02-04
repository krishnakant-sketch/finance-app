// import React from "react";
// import axios from "axios";
// import { IconButton, InputAdornment } from "@mui/material";
// import { Visibility, VisibilityOff } from "@mui/icons-material";
// import { TextField } from "@mui/material";
// import "../styles/Login.css";
// import { Link, useNavigate } from "react-router-dom";
// import Register from "./Register";


// function Login() {
//   const [username, setUserName] = React.useState("");
//   const [email, setEmail] = React.useState("");
//   const [password, setPassword] = React.useState("");
//   const [showPassword, setShowPassword] = React.useState(false);
//   const navigate =useNavigate();
  
//   // const navigate = useNavigate();

// const handleSubmit = async (e) => {
//   e.preventDefault(); // ✅ prevent form reload
//   try {
//     const res = await axios.post("http://localhost:5000/login", {
//       email,
//       password,
//     });

//     // ✅ save user ID to localStorage
//     localStorage.setItem("token",res.data.token)
//     localStorage.setItem("userId", res.data.user.id);
//     localStorage.setItem("username", res.data.user.username);

//     alert("Login successful!");
//     navigate("/dashboard");
//   } catch (err) {
//     alert(err.response?.data?.error || "Login failed");
//   }
// };


//   const handleToggle = () => {
//     setShowPassword(!showPassword);
//   };

//   return (
//     <div className="login-container">
//       <h6 className="text-grey-500 text-lg">Login</h6>
//       {/* <label>Username:</label>
//       <input
//         type="text"
//         onChange={(e) => setUserName(e.target.value)}
//         placeholder="Username"
//       />{" "} */}
//       <label className="font-bold">Email</label>
//       <input
//         type="text"
//         onChange={(e) => setEmail(e.target.value)}
//         placeholder="Enter your Email"
//       />
//       {"     "}
//       <label className="font-bold">Password</label>
//       <TextField
//         fullWidth
//         placeholder="Password"
//         sx={{ marginBottom: "15px", width: "100%" }}
//         type={showPassword ? "text" : "password"}
//         onChange={(e) => setPassword(e.target.value)}
//         InputProps={{
//           endAdornment: (
//             <InputAdornment position="end">
//               <IconButton onClick={handleToggle} edge="end">
//                 {showPassword ? <VisibilityOff /> : <Visibility />}
//               </IconButton>
//             </InputAdornment>
//           ),
//         }}
//       />
//       <button onClick={handleSubmit}>Submit</button>
//       <p>
//         Don’t have an account? <Link to="/register">Register here</Link>
//       </p>
     
//     </div>
//   );
// }

// export default Login;


import React from "react";
import axios from "axios";
import { IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { TextField } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.user.id);
      localStorage.setItem("username", res.data.user.username);

      alert("Login successful!");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  const handleToggle = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-10 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          Login
        </h2>

        {/* Email */}
        <label className="block font-semibold text-gray-600 mb-2">Email</label>
        <input
          type="text"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your Email"
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
        />

        {/* Password */}
        <label className="block font-semibold text-gray-600 mb-2">Password</label>
        <TextField
          fullWidth
          placeholder="Password"
          type={showPassword ? "text" : "password"}
          onChange={(e) => setPassword(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={handleToggle} edge="end">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          className="mb-4"
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition"
        >
          Submit
        </button>

        {/* Register Link */}
        <p className="text-sm text-gray-600 mt-4 text-center">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 ">
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
