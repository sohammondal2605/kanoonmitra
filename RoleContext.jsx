import {
  createContext,
  useContext,
  useState,
} from "react";

const RoleContext =
  createContext();

export function RoleProvider({
  children,
}) {

  // customer OR lawyer

  const [role, setRole] =
    useState("customer");

  return (

    <RoleContext.Provider
      value={{
        role,
        setRole,
      }}
    >

      {children}

    </RoleContext.Provider>

  );
}

export function useRole() {

  return useContext(RoleContext);
}