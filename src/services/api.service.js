import axios from "axios";
export default (baseURL = "/api") => axios.create({ baseURL, headers: { "Content-Type": "application/json", Accept: "application/json" } });
