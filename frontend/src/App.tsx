import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Slide, ToastContainer } from "react-toastify";

import { LoginPage, SignupPage, ActivationPage } from "./routes.ts";
import { loadUser } from "./redux/actions/user.ts";
import Store from "./redux/store.ts";

const App = () => {
  useEffect(() => {
    Store.dispatch(loadUser());
  }, []);

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<div>Home</div>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/sign-up" element={<SignupPage />} />
          <Route
            path="/activation/:activation_token"
            element={<ActivationPage />}
          />
        </Routes>
      </BrowserRouter>
      <ToastContainer position="top-center" transition={Slide} />
    </div>
  );
};

export default App;
