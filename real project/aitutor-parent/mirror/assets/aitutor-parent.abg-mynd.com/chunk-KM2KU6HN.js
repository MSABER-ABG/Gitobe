// src/app/core/utils/http-error-message.ts
function getHttpErrorMessage(error, fallback) {
  const payload = error?.error;
  if (typeof payload === "string" && payload.trim()) {
    return payload.trim();
  }
  if (payload && typeof payload === "object") {
    const source = payload;
    const candidates = [
      source["message"],
      source["error"],
      source["detail"],
      source["title"]
    ];
    const message = candidates.find((value) => typeof value === "string" && value.trim());
    if (typeof message === "string") {
      return message.trim();
    }
  }
  const directMessage = error?.message;
  if (typeof directMessage === "string" && directMessage.trim()) {
    return directMessage.trim();
  }
  return fallback;
}

export {
  getHttpErrorMessage
};
//# sourceMappingURL=chunk-KM2KU6HN.js.map
