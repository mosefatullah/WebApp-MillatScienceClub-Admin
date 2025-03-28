import { useEffect } from "react";
import { api } from "../utils/data";

export default function Events() {
 useEffect(() => {
  fetchMembers();
 }, []);

 const fetchMembers = async () => {
  try {
   const response = await fetch(api + "/member/list", {
    method: "GET",
    credentials: "include",
   });
   const data = await response.json();
   console.log(data);
  } catch (error) {
   console.error("Error fetching members:", error);
  }
 };

 return (
  <>
   <h1 style={{ marginTop: "10px" }}>Events</h1>
  </>
 );
}
