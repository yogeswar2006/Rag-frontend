import { useState, useEffect, createContext } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import api from "./axios";
import { ACCESS_TOKEN ,REFRESH_TOKEN} from "./token";

const AuthContext = createContext();

function AuthProvider({ children }) {
  const [loading, setLoading] = useState(false);
  const [user,setUser]=useState(null)
   const navigate = useNavigate()
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const auth = async () => {
      try {
        setLoading(true)
        const token = localStorage.getItem(ACCESS_TOKEN);
        const googleAccessToken = localStorage.getItem("GOOGLE_ACCESS_TOKEN");
        if (token) {
          const decode = jwtDecode(token);
          const tokenExpiration = decode.exp;
          if (tokenExpiration < Date.now() / 1000) {
            await refreshToken();
          } else {
            setIsAuthorized(true);
          }
        } else if (googleAccessToken) {
          const isGoogleTokenValid =
            await ValidataGoogleToken(googleAccessToken);
          // console.log("google token is valid",googleAccessToken);
          if (isGoogleTokenValid) {
            setIsAuthorized(true);
          } else {
            setIsAuthorized(false);
          }
        } else {
          setIsAuthorized(false);
        }
      } catch (error) {
           console.log("error at auth provider!")
           setIsAuthorized(false)
      }finally{
        setLoading(false)
      }
    };

    auth();

    const access_token = localStorage.getItem(ACCESS_TOKEN)

    {access_token &&  api.get("/users/api/auth/user/")
        .then(res => {

            // console.log("User:", res.data)
            setUser(res.data)
            

            setIsAuthorized(true)
            if(res.data.company){
              navigate("/mainpage")
            }else{
              navigate("/companyform")
            }

        })
        .catch(err => {

            console.log(err)
            navigate("/")

        })}



  }, []);

  const refreshToken = async () => {
    const refresh = localStorage.getItem("REFRESH_TOKEN");
    try {
      const res = await api.post("/api/token/refresh/", {
        refresh: refresh,
      });
      if (res.status == 200) {
        localStorage.setItem("ACCESS_TOKEN", res.data.access);
        setIsAuthorized(true);
      } else {
        setIsAuthorized(false);
      }
    } catch (error) {
      console.log("Error at refresh token ", error);
      setIsAuthorized(false);
    }
  };

  const ValidataGoogleToken = async (googleAccessToken) => {
    try {
      const res = await api.post(
        "/api/google/validate_token/",
        {
          access_token: googleAccessToken,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      // console.log("validated response", res.data);
      return res.data.valid;
    } catch (error) {
      console.log("Error at validating google token", error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem(ACCESS_TOKEN);
    localStorage.removeItem(REFRESH_TOKEN);
    localStorage.removeItem("GOOGLE_ACCESS_TOKEN");
    setIsAuthorized(false);
    window.location.reload();
  };

  return loading ? (
    <div className="text-white text-center text-2xl">
      Loading.... loading .....
    </div>
  ) : (
    <AuthContext.Provider value={{ isAuthorized,user,setUser, logout, setIsAuthorized }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext };
export default AuthProvider;
