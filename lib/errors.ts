// appwrite unreachable, not an auth failure - don't log the user out
export class SessionUnavailableError extends Error {
  constructor(cause?: unknown) {
    super("Could not reach the authentication service.");
    this.name = "SessionUnavailableError";
    this.cause = cause;
  }
}
