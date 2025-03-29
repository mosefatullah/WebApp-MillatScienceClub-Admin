async function through(method, url, body, success, error) {
 const bodyObj = {
  method: method,
  credentials: "include",
  headers: {
   "Content-Type": "application/json",
  },
 };
 if (url.includes("upload")) {
  bodyObj.headers = {};
 }
 if (method === "POST" && body) {
  if (url.includes("upload")) {
   bodyObj.body = body;
  } else if (typeof body === "object") {
   bodyObj.body = JSON.stringify(body);
  }
 }
 return await fetch(url, bodyObj)
  .then((res) => res.json())
  .then((data) => {
   if (error && data.error) {
    error(data);
   } else if (success) {
    success(data);
   }
  })
  .catch((err) => {
   if (error)
    error({
     error: err.message,
    });
  });
}

export const api = "https://api.mscbd.org/api/v1";
export const uploadHost = "https://api.mscbd.org";

export const login = ({ email, password }, success, error) => {
 through("POST", api + "/auth/login", { email, password }, success, error);
};

export const checkAuth = (success, error) => {
 through("GET", api + "/auth/verify", null, success, error);
};

export const logout = () => {
 const fn = () => {
  localStorage.setItem("athnctd", false);
  location.reload();
 };
 through("POST", api + "/auth/logout", null, fn, fn);
};

export const getEventList = (success, error) => {
 through("GET", api + "/event/list", null, success, error);
};

export const getUserList = (success, error) => {
 through("GET", api + "/user/list", null, success, error);
};

export const getEventById = (id, success, error) => {
 through("GET", api + "/event/" + id, null, success, error);
};

export const addUser = (user, success, error) => {
 through("POST", api + "/auth/signup", user, success, error);
};

export const addEvent = (event, success, error) => {
 through("POST", api + "/event/create", event, success, error);
};

export const deleteUser = (id, success, error) => {
 through("DELETE", api + "/user/" + id, null, success, error);
};

export const deleteEvent = (id, success, error) => {
 through("DELETE", api + "/event/" + id, null, success, error);
};

export const deleteMember = (id, success, error) => {
 through("DELETE", api + "/member/" + id, null, success, error);
};

export const getResourceList = (success, error) => {
 through("GET", api + "/resource/list", null, success, error);
};

export const addResource = (resource, success, error) => {
 through("POST", api + "/resource/create", resource, success, error);
};

export const deleteResource = (id, success, error) => {
 through("DELETE", api + "/resource/" + id, null, success, error);
};

export const uploadImage = (formData, success, error) => {
 through(
  "POST",
  api + "/upload/image/?host=" + uploadHost,
  formData,
  success,
  error
 );
};

export const updateEvent = (eventId, event, success, error) => {
 through("POST", api + "/event/update/" + eventId, event, success, error);
};
