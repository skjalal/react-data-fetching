import type { Request, Response, NextFunction } from "express";
import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Reads a local JSON file from /src/data and returns its content.
 * - Uses fs/promises to read and JSON.parse to validate the content.
 * - Responds with 500 on read/parse errors, 404 if the file is missing.
 *
 * If you need a different file, change DATA_FILE to your filename.
 */
const DATA_FILE = "places.json";
const USER_PLACE = "user-places.json";

export async function getPlace(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    // Resolve the file path relative to the project root (process.cwd())
    // For a typical project layout: <repoRoot>/src/data/data.json
    const filePath = path.join(process.cwd(), "src", "data", DATA_FILE);

    // Read file content
    const raw = await fs.readFile(filePath, "utf-8");

    // Parse JSON (throws if invalid)
    const json = JSON.parse(raw);

    // Return the parsed JSON
    res.status(200).json(json);
  } catch (err: unknown) {
    // Distinguish file-not-found from other errors
    if (
      typeof err === "object" &&
      err &&
      "code" in err &&
      (err as { code?: string }).code === "ENOENT"
    ) {
      res.status(404).json({ error: `File not found: ${DATA_FILE}` });
      return;
    }
    next(err); // Forward other errors to centralized error handler
  }
}

export async function getUserPlaces(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    // Resolve the file path relative to the project root (process.cwd())
    // For a typical project layout: <repoRoot>/src/data/data.json
    const filePath = path.join(process.cwd(), "src", "data", USER_PLACE);

    // Read file content
    const raw = await fs.readFile(filePath, "utf-8");

    // Parse JSON (throws if invalid)
    const json = JSON.parse(raw);

    // Return the parsed JSON
    res.status(200).json(json);
  } catch (err: unknown) {
    // Distinguish file-not-found from other errors
    if (
      typeof err === "object" &&
      err &&
      "code" in err &&
      (err as { code?: string }).code === "ENOENT"
    ) {
      res.status(404).json({ error: `File not found: ${USER_PLACE}` });
      return;
    }
    next(err); // Forward other errors to centralized error handler
  }
}

export async function updateUserPlaces(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { places } = req.body;
    await fs.writeFile("./src/data/user-places.json", JSON.stringify(places));

    res.status(200).json({ message: "User places updated!" });
  } catch (err: unknown) {
    // Distinguish file-not-found from other errors
    if (
      typeof err === "object" &&
      err &&
      "code" in err &&
      (err as { code?: string }).code === "ENOENT"
    ) {
      res.status(404).json({ error: `File not found: ${USER_PLACE}` });
      return;
    }
    next(err); // Forward other errors to centralized error handler
  }
}
