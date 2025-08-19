import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import { ThemeProvider } from "styled-components";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter } from "react-router-dom"; // <-- Import this
import theme from "./theme";
import AppRoutes from "./routes/routes";




function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter> {/* <-- Wrap everything inside this */}
        <div className="App">
          <Navbar />
          <AppRoutes />
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
