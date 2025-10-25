import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import Test from "./components/Card";
function App() {
  const theme = createTheme({
    typography: {
      fontFamily: ["Static"],
    },
  });
  return (
    <>
      <ThemeProvider theme={theme}>
        <Test />
      </ThemeProvider>
    </>
  );
}

export default App;
