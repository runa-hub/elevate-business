import React, { use } from "react";
import { AuthContext } from "../../Auth/AuthContext";
import { Link, useNavigate } from "react-router";
import { FcGoogle } from "react-icons/fc";

const SignIn = () => {
  // const { login } = use(AuthContext);
  const { login, googleLogIn } = use(AuthContext);
  const navigate = useNavigate();

  const handleSignIn = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    console.log("baa baa black sheep", email, password);

    login(email, password)
      .then((result) => {
        console.log("Login success:", result.user);
        navigate("/profile");
      })
      .catch((err) => console.log("Error:", err.message));
  };
  const handlleGoogleLogIn = () => {
    googleLogIn()
      .then(
        (result) => toast.success("Google login successful!"),
        navigate("/")
      )
      .catch((err) => toast.error("Google login failed: " + err.message));
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">SignIn now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSignIn}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                  required
                />
                <label className="label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="input"
                  placeholder="Password"
                  required
                />
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button type="submit" className="btn btn-neutral mt-4">
                  Login
                </button>

                <button onClick={handlleGoogleLogIn} className="btn mt-2">
                  <FcGoogle /> Continue with Google
                </button>
                <div>
                  <Link to="/auth/signUp">
                    <button
                      type="button"
                      className="btn btn-outline mt-4 w-full"
                    >
                      SignUp
                    </button>
                  </Link>
                </div>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
