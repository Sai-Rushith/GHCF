import { useEffect } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setCity } from "../redux/userSlice";

export default function useCurrentCity() {
  const dispatch = useDispatch();

  useEffect(() => {
    let isMounted = true;

    // Check browser support
    if (!navigator.geolocation) {
      console.error("Geolocation is not supported by this browser");
      return;
    }

    const handleSuccess = async (pos) => {
      try {
        const { latitude, longitude } = pos.coords;

        const result = await axios.get(
          "https://api.geoapify.com/v1/geocode/reverse",
          {
            params: {
              lat: latitude,
              lon: longitude,
              format: "json",
              apiKey: process.env.REACT_APP_GEOAPIFY_API_KEY,
            },
          },
        );

        const location = result.data?.results?.[0];

        const city =
          location?.city ||
          location?.county ||
          location?.state ||
          location?.town;

        if (!city) {
          console.error("Could not determine your city");
          return;
        }

        if (isMounted) {
          console.log("Current city:", city);
          dispatch(setCity(city));
        }
      } catch (error) {
        console.error("Unable to fetch location:", error.message);
      }
    };

    const handleError = (error) => {
      console.error("Geolocation error:", error.message);
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 300000,
    });

    return () => {
      isMounted = false;
    };
  }, [dispatch]);
}
