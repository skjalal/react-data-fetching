import { useRef, useState, useCallback, useEffect } from "react";

import Places from "./components/Places.tsx";
import Modal from "./components/Modal.tsx";
import DeleteConfirmation from "./components/DeleteConfirmation.tsx";
import logoImg from "./assets/logo.png";
import AvailablePlaces from "./components/AvailablePlaces.tsx";
import type { ApiResponse, Place } from "./utils/data-types.ts";
import { updateUserPlaces, fetchUserPlaces } from "./utils/http.ts";
import "./App.css";
import ErrorPage from "./components/ErrorPage.tsx";

function App() {
  const selectedPlace = useRef<Place>(null);
  const [userPlaces, setUserPlaces] = useState<Place[]>([]);

  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const [errorUpdatingPlaces, setErrorUpdatingPlaces] =
    useState<ApiResponse | null>(null);
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);

  useEffect(() => {
    const loadUserPlaces = async (): Promise<void> => {
      setIsFetching(true);
      setError(null);
      try {
        const getUserPlaces = await fetchUserPlaces();
        setUserPlaces(getUserPlaces);
      } catch (err) {
        if (err instanceof Error) {
          setError(err);
        }
      }
      setIsFetching(false);
    };
    loadUserPlaces();
  }, []);

  const handleStartRemovePlace = (place: Place): void => {
    setModalIsOpen(true);
    selectedPlace.current = place;
  };

  const handleStopRemovePlace = (): void => {
    setModalIsOpen(false);
  };

  const handleSelectPlace = async (selectedPlace: Place): Promise<void> => {
    setUserPlaces((prevPickedPlaces) => {
      if (!prevPickedPlaces) {
        prevPickedPlaces = [];
      }
      if (prevPickedPlaces.some((place) => place.id === selectedPlace.id)) {
        return prevPickedPlaces;
      }
      return [selectedPlace, ...prevPickedPlaces];
    });
    try {
      await updateUserPlaces([selectedPlace, ...userPlaces]);
    } catch (error) {
      console.log(error);
      setUserPlaces((prev) => {
        console.log("Reverting back Place state: ", prev);
        return userPlaces;
      });
      if (error instanceof Error) {
        setErrorUpdatingPlaces({
          message: error.message || "Failed to update places.",
        });
      }
    }
  };

  const handleRemovePlace = useCallback(async () => {
    setUserPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current?.id)
    );

    try {
      await updateUserPlaces(
        userPlaces.filter((place) => place.id !== selectedPlace.current?.id)
      );
    } catch (error) {
      console.log(error);
      setUserPlaces((prev) => {
        console.log("Reverting back Place state: ", prev);
        return userPlaces;
      });
      if (error instanceof Error) {
        setErrorUpdatingPlaces({
          message: error.message || "Failed to delete places.",
        });
      }
    }

    setModalIsOpen(false);
  }, [userPlaces]);

  const handleError = () => setErrorUpdatingPlaces(null);

  return (
    <>
      <Modal open={errorUpdatingPlaces !== null} onClose={handleError}>
        {errorUpdatingPlaces !== null && (
          <ErrorPage
            title="An error occured!"
            message={errorUpdatingPlaces.message}
            onConfirm={handleError}
          />
        )}
      </Modal>
      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        {error !== null && (
          <ErrorPage title="An error occurred!" message={error.message} />
        )}
        {error === null && (
          <Places
            title="I'd like to visit ..."
            isLoading={isFetching}
            loadingText="Fetching data ..."
            fallbackText="Select the places you would like to visit below."
            places={userPlaces}
            onSelectPlace={handleStartRemovePlace}
          />
        )}

        <AvailablePlaces onSelectPlace={handleSelectPlace} />
      </main>
    </>
  );
}

export default App;
