import { defineEventHandler } from "h3";
import { handleLogin } from "../../utils/auth";

export default defineEventHandler((event) => handleLogin(event));
