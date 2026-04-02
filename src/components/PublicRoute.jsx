
import { Navigate,useNavigate } from 'react-router-dom'


import { AuthContext } from '../auth/authProvider'
import { useContext } from 'react'


function PublicRoute({children}){
     
   
    const {isAuthorized} = useContext(AuthContext)

     return isAuthorized ? <Navigate to={'/mainpage'} />:children
}

export default PublicRoute