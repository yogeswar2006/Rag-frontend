
import { useNavigate } from "react-router-dom";
import { useEffect,useContext } from "react";

import api from "../auth/axios";
import { AuthContext } from "../auth/authProvider";
 
 import { ACCESS_TOKEN } from "../auth/token";


function RedirectGoogleAuth(){
  const navigate = useNavigate()
  const {setIsAuthorized,setUser}=useContext(AuthContext)
  

  

useEffect(() => {

    const queryParams = new URLSearchParams(window.location.search)
    const accessToken = queryParams.get("access_token")

    if (accessToken) {

        // console.log("JWT received:", accessToken)

        // store JWT
        localStorage.setItem(ACCESS_TOKEN, accessToken)

        // remove token from URL
        window.history.replaceState({}, document.title, "/login/callback")

        

    } else {

        console.log("No token found in URL")
        navigate("/")

    }

}, [navigate])


    return (
        <>
        <div className="text-white text-2xl text-center">Logging in.......</div>
        </>
    )
}

export default RedirectGoogleAuth