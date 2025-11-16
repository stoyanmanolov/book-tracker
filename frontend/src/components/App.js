import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "components";
import { Login, Register, BooksPage, SearchPage } from "pages";
import { AuthProvider, AuthContext, BookProvider } from "context";

function PrivateRoute({ children }) {
  const { user, loading } = React.useContext(AuthContext);

  if (loading) {
    return <div>Loading...</div>;
  }

  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <AuthProvider>
      <BookProvider>
        <Router>
          <Navbar />
          <main className="container py-4">
            <Routes>
              <Route path="/" element={<Navigate to="/books" replace />} />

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

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </Router>
      </BookProvider>
    </AuthProvider>
  );
}

export default App;
