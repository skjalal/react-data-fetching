import React, { useState, useEffect } from "react";

import Places from "./Places.tsx";
import ErrorPage from "./ErrorPage.tsx";
import type { Place, AvailablePlacesProps } from "../utils/data-types.ts";
import { sortPlacesByDistance } from "../utils/loc.ts";
import { fetchAvailablePlaces } from "../utils/http.ts";

const AvailablePlaces: React.FC<AvailablePlacesProps> = ({ onSelectPlace }) => {
  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [availablePlaces, setAvailablePlaces] = useState<Place[]>([]);
  const [error, setError] = useState<Error>();

  useEffect(() => {
    const fetchPlaces = async (): Promise<void> => {
      setIsFetching(true);
      try {
        const places: Place[] = await fetchAvailablePlaces();

        navigator.geolocation.getCurrentPosition((position) => {
          const { latitude, longitude } = position.coords;
          const sortedPlaces = sortPlacesByDistance(
            places,
            latitude,
            longitude
          );
          setAvailablePlaces(sortedPlaces);
          setIsFetching(false);
        });
      } catch (err) {
        if (err instanceof Error) {
          setError(err);
        }
        setIsFetching(false);
      }
    };
    fetchPlaces();
  }, []);

  if (error) {
    return <ErrorPage title="An error occurred!" message={error.message} />;
  }

  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      isLoading={isFetching}
      loadingText="Fetching place data..."
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
};

export default AvailablePlaces;
