import {Link} from 'react-router-dom';


import { AuthContext } from '../auth/authProvider';
import { useContext } from 'react';

function Navabar(){

    const {isAuthorized,logout}=useContext(AuthContext)
  const handleLogout=()=>{
    logout()
  }
  
    return (

        <>
          <div className='flex justify-between text-white'>
                <div className='flex justify-between items-center'>
                   <div className='flex justify-center items-center gap-2'>
                        <Link to={'/'}>
                  
                    
                    </Link>
                    <h1 className='text-2xl font-bold'>Car Repair</h1>
                   </div>

                    
                </div>
                <div className='flex justify-around items-center gap-6'>
                    <div className='flex gap-2'>
                         <Link className='p-1  rounded border text-xl bg-amber-100 text-black'>Policies</Link>
                         <Link className='p-1  rounded border text-xl bg-amber-100 text-black'>settings</Link>
                    </div>
                    {isAuthorized ? <div><Link onClick={handleLogout} className='p-1  rounded border text-xl bg-amber-100 text-black'>Logout</Link></div> : (
                        <div className='flex gap-2'>
                            <Link to={'/login'} className='p-1  rounded border text-xl bg-amber-100 text-black'>Login</Link>
                            <Link to={'/register'} className='p-1  rounded border text-xl bg-amber-100 text-black'>Register</Link>
                        </div>  
                    )
                    }
                    
                    
                </div>

              
          </div>
        </>
    )
}

export default Navabar