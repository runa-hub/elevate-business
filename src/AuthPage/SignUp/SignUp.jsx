import React, { useState,  use } from "react";
import { AuthContext } from "../../Auth/AuthContext";
import { updateProfile } from "firebase/auth";
import { auth } from "../../Auth/firebase.config";
import { FcGoogle } from "react-icons/fc";


import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const SignUp = () => {
  const {  creatUser, googleLogIn  } = use(AuthContext);
  const [error, setError] = useState("");
  const navigate = useNavigate();


  const handleSignUp = (event) => {
    event.preventDefault();
    const displayName = event.target.displayName.value;
    const photoURL = event.target.photoURL.value;
    const email = event.target.email.value;
    const password = event.target.password.value;

    setError("");

    creatUser(email, password)
      .then((result) => {
        event.target.reset();

        updateProfile(auth.currentUser, { displayName, photoURL })
          .then(() => {
            toast.success("Profile updated successfully!");
          })
          .catch((err) => console.error(err));

      
        const newUser = {
          name: displayName,
          email,
          image: photoURL,
        };
        fetch("http://localhost:3000/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((data) => console.log("User saved in DB:", data));

        toast.success("SignUp successful!");
        navigate("/");
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        toast.error("SignUp failed: " + err.message);
      });
  };

  // Google login
  const handleGoogleLogIn = () => {
    googleLogIn()
      .then((result) => {
        const user = result.user;

        const newUser = {
          name: user.displayName,
          email: user.email,
          image: user.photoURL,
        };

        fetch("http://localhost:3000/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((data) => console.log("Google user saved:", data));

        toast.success("Google login successful!");
        navigate("/");
      })
      .catch((err) => {
        console.error(err);
        toast.error("Google login failed: " + err.message);
      });
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">SignUp now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSignUp}>
              <label className="label">User Name</label>
              <input
                type="text"
                name="displayName"
                placeholder="User name"
                className="input input-bordered"
                required
              />

              <label className="label">Photo URL</label>
              <input
                type="text"
                name="photoURL"
                placeholder="Photo URL"
                className="input input-bordered"
              />

              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="input input-bordered"
                required
              />

              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="input input-bordered"
                required
              />

              <div className="mt-4">
                <button type="submit" className="btn btn-neutral w-full">
                  SignUp
                </button>
              </div>

              <p className="text-center my-2">------Or------</p>

              <button
                type="button"
                onClick={handleGoogleLogIn}
                className="btn btn-outline w-full flex items-center justify-center"
              >
                <FcGoogle className="mr-2" /> Continue with Google
              </button>

              {error && <p className="text-red-500 mt-2">{error}</p>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
