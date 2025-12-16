const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const coordinateCache = {};

async function getCoordinates(city) {
  const key = city.toLowerCase();

  if (coordinateCache[key]) {
    console.log(`🟢 Cache hit for ${city}`);
    return coordinateCache[key];
  }

  console.log(`🔵 Fetching coordinates for ${city}`);

  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
    city
  )}`;

  const res = await fetch(url, {
    headers: {
      "User-Agent": "TripCompare/1.0",
    },
  });

  const data = await res.json();

  if (!data.length) {
    throw new Error(`City not found: ${city}`);
  }

  const coords = {
    lat: data[0].lat,
    lon: data[0].lon,
  };

  coordinateCache[key] = coords;
  return coords;
}

app.get("/", (req, res) => {
  res.send("TripCompare Backend is running 🚀");
});

app.get("/api/search", async (req, res) => {
  try {
    const { from, to, date } = req.query;

    if (!from || !to) {
      return res.status(400).json({
        error: "From and To cities are required",
      });
    }

    const fromCoords = await getCoordinates(from);
    const toCoords = await getCoordinates(to);

    const osrmURL = `https://router.project-osrm.org/route/v1/driving/${fromCoords.lon},${fromCoords.lat};${toCoords.lon},${toCoords.lat}?overview=false`;

    const routeRes = await fetch(osrmURL);
    const routeData = await routeRes.json();

    if (!routeData.routes || !routeData.routes.length) {
      throw new Error("Route not found");
    }

    const distanceKm = (
      routeData.routes[0].distance / 1000
    ).toFixed(1);

    const durationMin = Math.round(
      routeData.routes[0].duration / 60
    );

    const busPrice = Math.round(100 + distanceKm * 8);
    const trainPrice = Math.round(100 + distanceKm * 5);

    res.json({
      from,
      to,
      date,
      distanceKm,
      durationMin,
      results: [
        {
          mode: "Bus",
          provider: "State Transport",
          price: busPrice,
          duration: `${Math.floor(durationMin / 60)}h ${durationMin % 60}m`,
        },
        {
          mode: "Train",
          provider: "Indian Railways",
          price: trainPrice,
          duration: `${Math.floor((durationMin * 0.8) / 60)}h ${Math.round(
            (durationMin * 0.8) % 60
          )}m`,
        },
      ],
    });
  } catch (err) {
    console.error("❌", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
