import { defineEventHandler } from "h3";
import { handleRegister } from "../../utils/auth";

export default defineEventHandler((event) => handleRegister(event));
