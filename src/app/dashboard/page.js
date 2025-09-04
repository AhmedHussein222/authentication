"use client";
import {useEffect} from "react"
import { clearUser } from "@/store/userSlice";
import { useDispatch, useSelector } from "react-redux";

function Page() {

  useEffect(() => {
    async function fetchUser() {
      const res = await fetch("/api/user");
      if (res.ok) {
        const data = await res.json();
        setUser(data);
      }
      else{
    window.location.href = "/login";
        
      }
    }
    fetchUser();
  }, []);
  const { id, name  } = useSelector((state) => state.user);
  const dispatch = useDispatch();




  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    dispatch(clearUser());

    window.location.href = "/login";
  };
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome back, {name}</p>
      <p>Welcome back, {id}</p>
      <button
        onClick={() => {
          dispatch(handleLogout());
          router.push("/login");
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Page;
