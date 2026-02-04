// niftyActions.js
import axios from "axios";

export const fetchNiftyData = () => {
  return async (dispatch) => {
    dispatch({ type: "NIFTY_REQUEST" });
    try {
      const res = await axios.get("http://localhost:5000/api/nifty"); // calls your Express route
      dispatch({ type: "NIFTY_SUCCESS", payload: res.data });
    } catch (error) {
      dispatch({ type: "NIFTY_FAILURE", error: error.message });
    }
  };
};
