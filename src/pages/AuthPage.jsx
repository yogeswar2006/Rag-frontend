import { useEffect, useState } from "react";
import AuthForm from "./AuthForm";

function AuthPage({inialMethod}){
    const [method,setMethod]=useState(inialMethod);

    useEffect(()=>{
        setMethod(inialMethod)
    },[inialMethod])

    const route = method==='Login'? '/users/api/token/':'/users/api/user/register/'

    return (
       <div>
        <AuthForm route={route} method={method} />
       </div>
    )
}

export default AuthPage;