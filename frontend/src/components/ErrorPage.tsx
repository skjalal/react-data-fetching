import React from "react";

import type { ErrorProps } from "../utils/data-types.ts";

const ErrorPage: React.FC<ErrorProps> = ({ title, message, onConfirm }) => {
  return (
    <div className="error">
      <h2>{title}</h2>
      <p>{message}</p>
      {onConfirm && (
        <div id="confirmation-actions">
          <button onClick={onConfirm} className="button">
            Okay
          </button>
        </div>
      )}
    </div>
  );
};

export default ErrorPage;
