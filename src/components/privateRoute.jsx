
import { Navigate } from 'react-router-dom'
import {useNavigate} from 'react-router-dom'
import { AuthContext } from '../auth/authProvider'
import { useContext } from 'react'


function PrivateRoute({children}){
     const navigate = useNavigate()
     
     const {isAuthorized}=useContext(AuthContext)
   

    if(isAuthorized==null){
     return <div>Loading .........</div>

    }
   

    return isAuthorized ? (children):<Navigate to={'/'} />
}

export default PrivateRoute