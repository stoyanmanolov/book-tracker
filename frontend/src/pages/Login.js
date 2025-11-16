import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { AuthContext } from "context";

const LoginSchema = Yup.object().shape({
  username: Yup.string().required("Username is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

function Login() {
  const { login, loginWithGoogle } = useContext(AuthContext);
  const navigate = useNavigate();

  const loadGoogleScript = (onLoad) => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = onLoad;
    document.body.appendChild(script);
  }

  useEffect(() => {
    loadGoogleScript(() => {
      const handleGoogleResponse = async (response) => {
        try {
          const idToken = response.credential;
          await loginWithGoogle(idToken);
          navigate("/books");
        } catch (err) {
          console.error(err);
          alert("Google login failed");
        }
      };

      // Script has loaded, now you can safely use window.google
      window.google.accounts.id.initialize({
        client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID,
        callback: handleGoogleResponse,
      });

      window.google.accounts.id.renderButton(
        document.getElementById("googleLoginDiv"),
        { theme: "outline", size: "large", width: "100%" }
      );
    });
  }, []);

  const handleSubmit = async (values, { setSubmitting, setErrors }) => {
    try {
      await login(values);
      navigate("/books");
    } catch (err) {
      setErrors({ password: "Invalid username or password" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mt-5 col-md-4">
      <h3 className="mb-3">Login</h3>
      <Formik
        initialValues={{ username: "", password: "" }}
        validationSchema={LoginSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="mb-2">
              <Field
                className="form-control"
                name="username"
                placeholder="Username"
              />
              <ErrorMessage
                name="username"
                component="div"
                className="text-danger small"
              />
            </div>

            <div className="mb-2">
              <Field
                type="password"
                className="form-control"
                name="password"
                placeholder="Password"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="text-danger small"
              />
            </div>

            <button
              type="submit"
              className="btn btn-dark w-100"
              disabled={isSubmitting}
            >
              Login
            </button>
          </Form>
        )}
      </Formik>
      <div className="mt-3">
        <div id="googleLoginDiv"></div>
      </div>
    </div>
  );
}

export default Login;