import {
  createContext,
  useContext,
  useState,
} from "react";

const ConnectionContext =
  createContext();

export function ConnectionProvider({
  children,
}) {

  // ALL CONNECTIONS HERE

  const [connections, setConnections] =
    useState([
      /*
      STRUCTURE:
      {
        id,
        lawyerId,
        customerId,
        status: "pending" | "accepted" | "paid" | "rejected"
      }
      */
    ]);

  // SEND REQUEST (customer → lawyer)

  const sendRequest = (
    lawyerId,
    customerId
  ) => {

    setConnections([
      ...connections,
      {
        id: Date.now(),
        lawyerId,
        customerId,
        status: "pending",
      },
    ]);

  };

  // LAWYER ACCEPT

  const acceptRequest = (id) => {

    setConnections(
      connections.map((c) =>
        c.id === id
          ? {
              ...c,
              status: "accepted",
            }
          : c
      )
    );

  };

  // PAYMENT DONE

  const markPaid = (id) => {

    setConnections(
      connections.map((c) =>
        c.id === id
          ? {
              ...c,
              status: "paid",
            }
          : c
      )
    );

  };

  // REJECT

  const rejectRequest = (id) => {

    setConnections(
      connections.map((c) =>
        c.id === id
          ? {
              ...c,
              status: "rejected",
            }
          : c
      )
    );

  };

  return (

    <ConnectionContext.Provider
      value={{
        connections,
        sendRequest,
        acceptRequest,
        rejectRequest,
        markPaid,
      }}
    >

      {children}

    </ConnectionContext.Provider>

  );
}

export const useConnection =
  () =>
    useContext(ConnectionContext);