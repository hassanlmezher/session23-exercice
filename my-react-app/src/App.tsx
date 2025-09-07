import { useState, useEffect } from "react";

export default function App() {
  const [data, setData] = useState(null);
  const [cityInput, setCityInput] = useState("San Francisco");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getWeatherData = () => {
    if (!cityInput.trim()) return;

    setLoading(true);
    setError(null);

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityInput}&appid=6a5b6ece13cf94ac6ba33f6a227bc8c6&units=metric`
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error(`City not found`);
        }
        return response.json();
      })
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    getWeatherData();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    getWeatherData();
  };

  const formatDate = () => {
    const now = new Date();
    const options = { weekday: "long", month: "long", day: "numeric" };
    return now.toLocaleDateString("en-US", options);
  };

  const formatTime = () => {
    const now = new Date();
    return now.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center"
      style={{ backgroundImage: "url('/Blur-3.jpeg')" }}
    >
      <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-xl p-6 w-full max-w-md">
        <div className="text-center mb-4">
          <h1 className="text-2xl font-semibold text-gray-800">
            {data ? data.name : "San Francisco"}
          </h1>
          <p className="text-gray-600 text-sm mt-1">{formatDate()}</p>
        </div>

        <div className="text-center mb-6">
          <p className="text-xs text-gray-500">Updated at {formatTime()}</p>
        </div>

        <div className="text-center mb-2">
          <p className="text-5xl font-light text-gray-800">
            {data ? Math.round(data.main.temp) : "23"}°C
          </p>
        </div>

        <div className="text-center mb-8">
          <p className="text-lg text-gray-600">
            {data ? Math.round(data.main.temp_min) : "23"}° -{" "}
            {data ? Math.round(data.main.temp_max) : "31"}°
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mb-4">
          <div className="flex">
            <input
              className="flex-grow border border-gray-300 rounded-l-lg py-2 px-4 focus:outline-none"
              onInput={(e) => setCityInput(e.target.value)}
              type="text"
              placeholder="Enter city name"
              value={cityInput}
            />
            <button
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-r-lg"
              type="submit"
            >
              Search
            </button>
          </div>
        </form>

        {loading && (
          <div className="flex justify-center items-center py-4">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 rounded mb-4">
            <p>{error}</p>
          </div>
        )}
      </div>
    </div>
  );
}
