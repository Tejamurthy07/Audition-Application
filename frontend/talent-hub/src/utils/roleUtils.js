export const isAdmin = () => {
  return (
    localStorage.getItem("role") ===
    "ADMIN"
  );
};

export const isCastingDirector =
  () => {
    return (
      localStorage.getItem(
        "role"
      ) === "CASTING_DIRECTOR"
    );
  };

export const isTalent = () => {
  return (
    localStorage.getItem("role") ===
    "TALENT"
  );
};

export const hasRole = (
  allowedRoles = []
) => {
  const role =
    localStorage.getItem("role");

  return allowedRoles.includes(
    role
  );
};