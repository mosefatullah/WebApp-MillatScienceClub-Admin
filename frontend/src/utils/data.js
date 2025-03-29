async function through(method, url, body, success, error) {
 const bodyObj = {
  method: method,
  credentials: "include",
  headers: {
   "Content-Type": "application/json",
  },
 };
 if (method === "POST" && body) {
  bodyObj.body = JSON.stringify(body);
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

export const api = "http://localhost:3000/api/v1";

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
}