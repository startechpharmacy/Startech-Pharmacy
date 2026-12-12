import api from "./api";

export const getAppointments = () =>

    api.get("/appointments");