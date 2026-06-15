import { useEffect } from "react";
import "./App.css";
import { Foodlist } from "./Foodlist";
import { Footer } from "./Footer";
import { HeadingComponent } from "./HeadingComponent";

function App() {
  useEffect(() => {
    alert("Thanks for opening my first React project!");
  }, []);

  return (
    <div className="App">
      <HeadingComponent />
      <Foodlist />
      <Footer />
    </div>
  );
}

export default App;