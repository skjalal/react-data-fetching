type ProgressBarProps = {
  timer: number;
};

type ModalProps = {
  open: boolean;
  onClose: () => void;
};

type DeleteConfirmationProps = {
  onConfirm: () => void;
  onCancel: () => void;
};

type Place = {
  id: string;
  title: string;
  image: {
    src: string;
    alt: string;
  };
  lat: number;
  lon: number;
};

type PlacesProps = {
  title: string;
  places: Place[];
  fallbackText: string;
  onSelectPlace: (place: Place) => void;
  isLoading: boolean;
  loadingText: string;
};

type AvailablePlacesProps = {
  onSelectPlace: (place: Place) => void;
};

type ErrorProps = {
  title: string;
  message: string;
  onConfirm?: () => void;
};

type ApiResponse = {
  message: string;
};

export type {
  ProgressBarProps,
  ModalProps,
  DeleteConfirmationProps,
  Place,
  PlacesProps,
  AvailablePlacesProps,
  ErrorProps,
  ApiResponse,
};
