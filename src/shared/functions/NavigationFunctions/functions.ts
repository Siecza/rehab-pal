import {
  ADMIN_BOTTOM_NAV,
  ADMIN_MAIN_NAVBAR_DATA,
  ADMIN_NAVBAR_DATA,
  CLIENT_BOTTOM_NAV,
  CLIENT_BOTTOM_NAV_MORE,
  CLIENT_NAVBAR_DATA,
  PHYSIO_ADMIN_BOTTOM_NAV,
  PHYSIO_ADMIN_BOTTOM_NAV_MORE,
  PHYSIO_ADMIN_NAVBAR_DATA,
  PHYSIO_ADMIN_SECONDARY_NAVBAR_DATA,
  PHYSIO_BOTTOM_NAV,
  PHYSIO_BOTTOM_NAV_MORE,
  PHYSIO_NAVBAR_DATA,
  PHYSIO_SECONDARY_NAVBAR_DATA,
} from "../../constants/navigation";

type UserLike =
  | {
      roles?: string[];
    }
  | null
  | undefined;

export function getNavigationForUser(user: UserLike) {
  const isAdmin = user?.roles?.includes("admin") ?? false;
  const isPhysio = user?.roles?.includes("physio") ?? false;
  const isPatient = user?.roles?.includes("patient") ?? false;

  if (isPhysio && isAdmin) {
    return {
      mainMenuItems: PHYSIO_ADMIN_NAVBAR_DATA,
      secondaryMenuItems: PHYSIO_ADMIN_SECONDARY_NAVBAR_DATA,
      secondaryTitle: "Physiotherapist/Admin Menu",
    };
  }

  if (isPhysio) {
    return {
      mainMenuItems: PHYSIO_NAVBAR_DATA,
      secondaryMenuItems: PHYSIO_SECONDARY_NAVBAR_DATA,
      secondaryTitle: "Physiotherapist Menu",
    };
  }

  if (isAdmin) {
    return {
      mainMenuItems: ADMIN_MAIN_NAVBAR_DATA,
      secondaryMenuItems: ADMIN_NAVBAR_DATA,
      secondaryTitle: "Admin Menu",
    };
  }

  if (isPatient) {
    return {
      mainMenuItems: CLIENT_NAVBAR_DATA,
      secondaryMenuItems: [],
      secondaryTitle: "",
    };
  }
  return {
    mainMenuItems: [],
    secondaryMenuItems: [],
    secondaryTitle: "",
  };
}

export function getBottomNavigationForUser(user: UserLike) {
  const isAdmin = user?.roles?.includes("admin") ?? false;
  const isPhysio = user?.roles?.includes("physio") ?? false;
  const isPatient = user?.roles?.includes("patient") ?? false;

  if (isPhysio && isAdmin) {
    return {
      mainMenuItems: PHYSIO_ADMIN_BOTTOM_NAV,
      moreMenuItems: PHYSIO_ADMIN_BOTTOM_NAV_MORE,
    };
  }

  if (isPhysio) {
    return {
      mainMenuItems: PHYSIO_BOTTOM_NAV,
      moreMenuItems: PHYSIO_BOTTOM_NAV_MORE,
    };
  }

  if (isAdmin) {
    return {
      mainMenuItems: ADMIN_BOTTOM_NAV,
      moreMenuItems: [],
    };
  }

  if (isPatient) {
    return {
      mainMenuItems: CLIENT_BOTTOM_NAV,
      moreMenuItems: CLIENT_BOTTOM_NAV_MORE,
    };
  }

  return {
    mainMenuItems: [],
    moreMenuItems: [],
  };
}
