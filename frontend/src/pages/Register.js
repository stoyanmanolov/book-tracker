import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { AuthContext } from "context";

const RegisterSchema = Yup.object().shape({
  username: Yup.string().required("Username is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required(),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

function Register() {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (values, { setSubmitting, setErrors }) => {
    try {
      await register({ username: values.username, password: values.password });
      alert("Registered successfully!");
      navigate("/login");
    } catch {
      setErrors({ username: "Registration failed" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mt-5 col-md-4">
      <h3 className="mb-3">Register</h3>
      <Formik
        initialValues={{ username: "", password: "", confirmPassword: "" }}
        validationSchema={RegisterSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="mb-2">
              <Field name="username" className="form-control" placeholder="Username" />
              <ErrorMessage name="username" component="div" className="text-danger small" />
            </div>
            <div className="mb-2">
              <Field type="password" name="password" className="form-control" placeholder="Password" />
              <ErrorMessage name="password" component="div" className="text-danger small" />
            </div>
            <div className="mb-2">
              <Field type="password" name="confirmPassword" className="form-control" placeholder="Confirm Password" />
              <ErrorMessage name="confirmPassword" component="div" className="text-danger small" />
            </div>
            <button type="submit" className="btn btn-dark w-100" disabled={isSubmitting}>
              Register
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default Register;