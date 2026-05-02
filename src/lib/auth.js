export const getAuth = () => {
  if (typeof window === "undefined") return null;

  return {
    token: localStorage.getItem("token"),
    role: localStorage.getItem("role"),
  };
};

export const logout = () => {
  localStorage.clear();
  window.location.href = "/login";
};