import React, { useState } from "react";
import './App.css';

// Welcome component
function Welcome(props) {
    return <h2 className="welcome">Welcome, {props.name}!</h2>;
}

// Goodbye component
function Goodbye(props) {
    return <h2 className="goodbye">Goodbye, {props.name}!</h2>;
}

function App() {
    const [welcomeNames, setWelcomeNames] = useState(["Zulhijja", "Omina", "Fariza"]);
    const [goodbyeNames, setGoodbyeNames] = useState(["Zulhijja", "Omina"]);
    const [newWelcomeName, setNewWelcomeName] = useState("");
    const [newGoodbyeName, setNewGoodbyeName] = useState("");

    const removeLastWelcome = () => setWelcomeNames(welcomeNames.slice(0, -1));
    const removeLastGoodbye = () => setGoodbyeNames(goodbyeNames.slice(0, -1));

    const addWelcomeName = () => {
        if (newWelcomeName.trim() !== "") {
            setWelcomeNames([...welcomeNames, newWelcomeName.trim()]);
            setNewWelcomeName("");
        }
    };

    const addGoodbyeName = () => {
        if (newGoodbyeName.trim() !== "") {
            setGoodbyeNames([...goodbyeNames, newGoodbyeName.trim()]);
            setNewGoodbyeName("");
        }
    };

    return (
        <div className="App">
            <h1>Engineering React Demo</h1>

            {welcomeNames.map((name, index) => (
                <Welcome key={index} name={name} />
            ))}

            {goodbyeNames.map((name, index) => (
                <Goodbye key={index} name={name} />
            ))}

            {/* Welcome inputs */}
            <div className="input-group">
                <input
                    type="text"
                    value={newWelcomeName}
                    onChange={(e) => setNewWelcomeName(e.target.value)}
                    placeholder="Enter new Welcome name"
                />
                <button onClick={addWelcomeName}>Add Welcome</button>
                <button onClick={removeLastWelcome}>Remove last Welcome</button>
            </div>

            {/* Goodbye inputs */}
            <div className="input-group">
                <input
                    type="text"
                    value={newGoodbyeName}
                    onChange={(e) => setNewGoodbyeName(e.target.value)}
                    placeholder="Enter new Goodbye name"
                />
                <button onClick={addGoodbyeName}>Add Goodbye</button>
                <button onClick={removeLastGoodbye}>Remove last Goodbye</button>
            </div>
        </div>
    );
}

export default App;




