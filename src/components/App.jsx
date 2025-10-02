import React from "react";
import Home from "./Home";
import Cart from "./Cart";

export default function App() {
  // super simple single page with toggle
  const [view, setView] = React.useState("home");
  return (
    <div style={{ padding: 20, fontFamily: "system-ui, Arial" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Advanced E-Commerce App</h1>
        <nav>
          <button onClick={() => setView("home")} style={{ marginRight: 8 }}>Home</button>
          <button onClick={() => setView("cart")}>Cart</button>
        </nav>
      </header>
      <main style={{ marginTop: 20 }}>
        {view === "home" ? <Home /> : <Cart onBack={() => setView("home")} />}
      </main>
    </div>
  );
}
