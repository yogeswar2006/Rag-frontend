import AuthProvider from "./auth/authProvider"
import {Routes,Route} from 'react-router-dom'
import PublicRoute from "./components/PublicRoute"
import PrivateRoute from "./components/privateRoute"
import DashboardPage from "./pages/Dashboard"
import UserDashboard from "./pages/Protected/UserDashboard"
import RedirectGoogleAuth from "./components/GoogleRedirectHandler"
import AuthPage from "./pages/AuthPage"
import CompanyForms from "./pages/Protected/CompanyForms"
import Profile from "./pages/Protected/Profile"


function App() {


  return (
    <>
      <AuthProvider>
              <Routes>
                
                  <Route path={'/'} element={<PublicRoute><DashboardPage/></PublicRoute>} />
                  <Route path={'/register'}  element={<PublicRoute><AuthPage inialMethod='Register' /></PublicRoute>}/>
                  <Route path={'/login'}  element={<PublicRoute><AuthPage inialMethod='Login' /></PublicRoute>}/>
                  <Route  path={'/companyform'} element={<PrivateRoute><CompanyForms/></PrivateRoute>} />
                  <Route path={'/mainpage'} element={<PrivateRoute><UserDashboard/></PrivateRoute>} /> 
                  <Route path={'/profile'} element={<PrivateRoute><Profile/></PrivateRoute>} />
                    <Route path={'/login/callback'} element={<RedirectGoogleAuth/>} />
              </Routes>
      </AuthProvider>
    </>
  )
}

export default App
