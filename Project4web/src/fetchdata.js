const API_URL = "https://dog.ceo/api/breeds/image/random";

export const fetchRandomDog = async (banList = []) => {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    const imageUrl = data.message;

    // Extract breed info from URL
    // Example: https://dog.ceo/breeds/hound-afghan/n02088094_1003.jpg
    const parts = imageUrl.split("/");
    const breedPart = parts[parts.length - 2]; // "hound-afghan"

    const [breedGroup, subBreed] = breedPart.split("-");

    const breedName = subBreed
      ? `${subBreed} ${breedGroup}` // "afghan hound"
      : breedGroup;

    // Check ban list
    const attributes = [
      breedName,
      breedGroup,
      subBreed || null
    ].filter(Boolean);

    const isBanned = attributes.some(attr => banList.includes(attr));

    if (isBanned) return null;

    return {
      image: imageUrl,
      breed: breedName,
      group: breedGroup,
      subBreed: subBreed || "None"
    };

  } catch (err) {
    console.error("Error fetching dog:", err);
    return null;
  }
};
