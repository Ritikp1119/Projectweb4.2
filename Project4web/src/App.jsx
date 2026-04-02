import { useState } from "react";
import "./App.css";

const API_URL = "https://dog.ceo/api/breeds/image/random";

// Extract breed info from Dog CEO image URL
const parseDogData = (imageUrl) => {
  const parts = imageUrl.split("/");
  const breedPart = parts[parts.length - 2]; // e.g. "hound-afghan"

  const [group, subBreed] = breedPart.split("-");

  const breedName = subBreed ? `${subBreed} ${group}` : group;

  return {
    image: imageUrl,
    breed: breedName,
    group,
    subBreed: subBreed || "None",
  };
};

export default function App() {
  const [currentDog, setCurrentDog] = useState(null);
  const [banList, setBanList] = useState([]);
  const [history, setHistory] = useState([]);

  const handleDiscover = async () => {
    let dog = null;

    // Keep fetching until we get a non-banned dog
    for (let i = 0; i < 10; i++) {
      const response = await fetch(API_URL);
      const data = await response.json();
      const parsed = parseDogData(data.message);

      const attributes = [parsed.breed, parsed.group, parsed.subBreed];
      const isBanned = attributes.some((attr) => banList.includes(attr));

      if (!isBanned) {
        dog = parsed;
        break;
      }
    }

    if (dog) {
      setCurrentDog(dog);
      setHistory((prev) => [dog, ...prev]);
    }
  };

  const toggleBan = (value) => {
    setBanList((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );

    if (currentDog) {
      const { breed, group, subBreed } = currentDog;
      if ([breed, group, subBreed].includes(value)) {
        setCurrentDog(null);
      }
    }
  };

  return (
    <div className="App">
      <h1>Discover Random Dogs</h1>

      <button onClick={handleDiscover}>Discover</button>

      {currentDog && (
        <div className="item-card">
          <img src={currentDog.image} alt="Dog" className="dog-img" />

          <p>
            Breed:{" "}
            <span
              className="clickable"
              onClick={() => toggleBan(currentDog.breed)}
            >
              {currentDog.breed}
            </span>
          </p>

          <p>
            Group:{" "}
            <span
              className="clickable"
              onClick={() => toggleBan(currentDog.group)}
            >
              {currentDog.group}
            </span>
          </p>

          <p>
            Sub-Breed:{" "}
            <span
              className="clickable"
              onClick={() => toggleBan(currentDog.subBreed)}
            >
              {currentDog.subBreed}
            </span>
          </p>
        </div>
      )}

      <div className="ban-list">
        <h2>Ban List</h2>
        {banList.length === 0 && <p>No banned attributes</p>}
        {banList.map((item) => (
          <span
            key={item}
            className="ban-item"
            onClick={() => toggleBan(item)}
          >
            {item} ✕
          </span>
        ))}
      </div>

      <div className="history">
        <h2>History</h2>
        {history.map((dog, index) => (
          <div key={index} className="history-item">
            <img src={dog.image} alt="Dog" className="history-img" />
            <p>{dog.breed}</p>
            <p>Group: {dog.group}</p>
            <p>Sub-Breed: {dog.subBreed}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
