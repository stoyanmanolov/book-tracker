import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "components";
import { Login, Register, BooksPage, SearchPage } from "pages";
import { AuthProvider, AuthContext, BookProvider } from "context";

function PrivateRoute({ children }) {
  const { user } = React.useContext(AuthContext);
  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <AuthProvider>
      <BookProvider>
        <Router>
          <Navbar />
          <div className="container py-4">
            <Routes>
              <Route path="/" element={<Navigate to="/books" />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/books"
                element={
                  <PrivateRoute>
                    <BooksPage />
                  </PrivateRoute>
                }
              />
              <Route
                path="/search"
                element={
                  <PrivateRoute>
                    <SearchPage />
                  </PrivateRoute>
                }
              />
            </Routes>
          </div>
        </Router>
      </BookProvider>
    </AuthProvider>
  );
}

export default App;