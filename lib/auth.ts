import { cache } from "react";
import { getLoggedInUser as getLoggedInUserAction } from "./actions/user.actions";

// dedupe user fetch
export const getLoggedInUser = cache(getLoggedInUserAction);
