export const checkError = (error) => {
  if (error.name !== "AbortError") {
    if (!navigator.onLine) return "No internet connection";
    if (error.message === "Server Error") {
      return "Weather service unavailable.";
    } else {
      return "Please try again!";
    }
  }
};