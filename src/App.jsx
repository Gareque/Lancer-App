import { useState } from "react";
import "./App.css";
import TextType from "./components/TextType/TextType";
import DarkVeil from "./components/Background/DarkVeil";

function App() {
  return (
    <div>
      <DarkVeil />   {/* no wrapper needed */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <TextType
          text={[
            "Welcome to Mike's Lancer logs.  We will be covering:",
            "Character Backgrounds and Expertises",
            "Gear and Loadouts",
            "Mission Briefings and Reports",
          ]}
          typingSpeed={75}
          pauseDuration={1500}
          showCursor={true}
          cursorCharacter="|"
        />
      </div>
    </div>
  );
}

export default App;
