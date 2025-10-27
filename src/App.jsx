import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Weather from "./components/Weather";
function App() {
  const theme = createTheme({
    typography: {
      fontFamily: ["Static"],
    },
  });
  return (
    <>
      <ThemeProvider theme={theme}>
        <Weather />
      </ThemeProvider>
    </>
  );
}

export default App;
