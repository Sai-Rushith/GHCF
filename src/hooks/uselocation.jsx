// useLocation.js
import { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setCity } from "../redux/userSlice";

export default function useLocation() {
  //   const [position, setPosition] = useState(null);
  //   const [error, setError] = useState(null);
  const GEOAPIKEY = "4787bacf7d804587962711ceb113704b";
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      // const { latitude, longitude } = pos.coords;
      // setPosition({ latitude, longitude });

      console.log("pos:", pos);
      const latitude = pos.coords.latitude;
      const longitude = pos.coords.longitude;
      const result = await axios.get(
        `https://api.geoapify.com/v1/geocode/reverse?lat=${latitude}&lon=${longitude}&format=json&apiKey=${GEOAPIKEY}`,
      );
      //  https://api.geoapify.com/v1/geocode/reverse?lat=52.47944744483806&lon=13.213967739855434&format=json&apiKey=YOUR_API_KEY
      console.log("location data:", result.data.results[0].city);
      dispatch(setCity(result.data.results[0].city));
    });
  }, [userData]); // run once
}
