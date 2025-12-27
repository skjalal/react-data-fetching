import type { ApiResponse, Place } from "./data-types";

const fetchAvailablePlaces = async (): Promise<Place[]> => {
  const response: Response = await fetch("http://localhost:3000/places");
  if (!response.ok) {
    throw new Error("Failed to fetch places");
  }
  const resData: Place[] = await response.json();
  return resData;
};

const fetchUserPlaces = async (): Promise<Place[]> => {
  const response: Response = await fetch("http://localhost:3000/user-places");
  if (!response.ok) {
    throw new Error("Failed to fetch user-places");
  }
  const resData: Place[] = await response.json();
  return resData;
};

const updateUserPlaces = async (places: Place[]): Promise<string> => {
  const response: Response = await fetch("http://localhost:3000/user-places", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ places }),
  });
  if (!response.ok) {
    throw new Error("Failed to update places");
  }
  const resData: ApiResponse = await response.json();
  return resData.message;
};

export { fetchAvailablePlaces, updateUserPlaces, fetchUserPlaces };
