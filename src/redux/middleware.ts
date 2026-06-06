import type { Middleware } from "@reduxjs/toolkit";
import type { RootState } from "./store";

const myMiddleware: Middleware<object, RootState> =
  () => (next) => (action) => {
    next(action);
  };

export default myMiddleware;
