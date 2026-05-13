import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const WalletContext =
  createContext();

export function WalletProvider({
  children,
}) {

  // COINS

  const [coins, setCoins] =
    useState(250);

  // COMMUNITY ACCESS

  const [
    communityUnlocked,
    setCommunityUnlocked,
  ] = useState(false);

  // FREE DAYS

  const [
    freeDaysRemaining,
    setFreeDaysRemaining,
  ] = useState(10);

  // MONTH RESET

  useEffect(() => {

    const currentMonth =
      new Date().getMonth();

    const savedMonth =
      localStorage.getItem(
        "communityMonth"
      );

    // FIRST TIME

    if (!savedMonth) {

      localStorage.setItem(
        "communityMonth",
        currentMonth
      );

    }

    // NEW MONTH RESET

    if (
      Number(savedMonth) !==
      currentMonth
    ) {

      setCommunityUnlocked(
        false
      );

      setFreeDaysRemaining(
        10
      );

      localStorage.setItem(
        "communityMonth",
        currentMonth
      );

    }

  }, []);

  // UNLOCK COMMUNITY

  const unlockCommunity = () => {

    if (coins >= 100) {

      setCoins(coins - 100);

      setCommunityUnlocked(
        true
      );

    }

  };

  return (

    <WalletContext.Provider
      value={{
        coins,
        setCoins,
        communityUnlocked,
        setCommunityUnlocked,
        unlockCommunity,
        freeDaysRemaining,
        setFreeDaysRemaining,
      }}
    >

      {children}

    </WalletContext.Provider>

  );

}

export const useWallet =
  () =>
    useContext(
      WalletContext
    );