import "./App.css";
import Routing from "./routes/Routing";
import { ThemeProvider } from "./context/ThemeContext";
function App() {
  return (
    <>
      <div className="bg-[#0a0a0b] text-white">
        <ThemeProvider>
          <Routing />
        </ThemeProvider>
      </div>
    </>
  );
}

export default App;
