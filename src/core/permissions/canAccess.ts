export const canAccess = (
  requiredAny: string[] | undefined,
  requiredAll: string[] | undefined,
  userPermissions: string[],
): boolean => {
  const any = requiredAny?.filter(Boolean) ?? [];
  const all = requiredAll?.filter(Boolean) ?? [];

  if (any.length === 0 && all.length === 0) {
    return true;
  }

  if (
    all.length > 0 &&
    !all.every((permission) => userPermissions.includes(permission))
  ) {
    return false;
  }

  if (
    any.length > 0 &&
    !any.some((permission) => userPermissions.includes(permission))
  ) {
    return false;
  }

  return true;
};
