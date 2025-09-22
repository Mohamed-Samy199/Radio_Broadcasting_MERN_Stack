export const baseUrl = "http://localhost:5000";

export const headers = {
    "Content-Type": "multipart/form-data",
    "authorization": `Muhammad__${localStorage.getItem("token")}`
};