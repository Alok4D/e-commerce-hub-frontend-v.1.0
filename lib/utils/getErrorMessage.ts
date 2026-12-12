export function getErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again."
): string {
  if (!error) return fallback;

  if (typeof error === "string") return error;

  if (typeof error === "object") {
    const errObj = error as {
      data?: {
        message?: string;
        errorSources?: Array<{ path?: string; message?: string }>;
      };
      message?: string;
      error?: string;
    };

    const firstSourceMsg = errObj.data?.errorSources?.[0]?.message;
    if (firstSourceMsg && firstSourceMsg.trim()) {
      return firstSourceMsg;
    }

    if (errObj.data?.message && errObj.data.message.trim()) {
      return errObj.data.message;
    }

    if (errObj.message && errObj.message.trim()) {
      return errObj.message;
    }

    if (errObj.error && errObj.error.trim()) {
      return errObj.error;
    }
  }

  return fallback;
}
