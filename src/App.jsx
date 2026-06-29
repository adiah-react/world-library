import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import LibraryHeader from "./components/LibraryHeader";
import { AuthProvider } from "./contexts/AuthContext";
import Browse from "./pages/Browse";
import LibraryHome from "./pages/LibraryHome";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#c4a35a", // archive-gold
    },
    secondary: {
      main: "#6b2d3e", // archive-burgundy
    },
    background: {
      default: "#1a1410",
      paper: "#2d221b",
    },
    text: {
      primary: "#e8dcc8",
      secondary: "rgba(232, 220, 200, 0.7)",
    },
  },
  typography: {
    fontFamily: '"Lora", "Times New Roman", serif',
    h1: {
      fontFamily: '"Cinzel", serif',
    },
    h2: {
      fontFamily: '"Cinzel", serif',
    },
    h3: {
      fontFamily: '"Cinzel", serif',
    },
    h4: {
      fontFamily: '"Cinzel", serif',
    },
    h5: {
      fontFamily: '"Cinzel", serif',
    },
    h6: {
      fontFamily: '"Cinzel", serif',
    },
  },
  components: {
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: "4px",
        },
      },
    },
  },
});

export function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-archive-bg">
            <LibraryHeader />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<LibraryHome />} />
                <Route path="/browse" element={<Browse />} />
              </Routes>
            </main>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
