import React from "react";

import ReactDOM from "react-dom/client";

import App from "./App";

import "./index.css";

import {
  RoleProvider,
} from "./context/RoleContext";

import {
  PostProvider,
} from "./context/PostContext";

import {
  WalletProvider,
} from "./context/WalletContext";

import {
  ConnectionProvider,
} from "./context/ConnectionContext";

import {
  AuthProvider,
} from "./context/AuthContext";



ReactDOM.createRoot(
  document.getElementById("root")
).render(

  <React.StrictMode>

    <WalletProvider>

      <RoleProvider>

        <PostProvider>

          <ConnectionProvider>

            <App />

          </ConnectionProvider>

        </PostProvider>

      </RoleProvider>

    </WalletProvider>

  </React.StrictMode>
);

<AuthProvider>

  <WalletProvider>

    <RoleProvider>

      <ConnectionProvider>

        <PostProvider>

          <App />

        </PostProvider>

      </ConnectionProvider>

    </RoleProvider>

  </WalletProvider>

</AuthProvider>