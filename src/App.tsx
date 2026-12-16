import {Route, Routes} from "react-router";
import {ProtectedRoute} from "./services/ProtectedRoute.tsx";
import {TypeSearchPage} from "./pages/TypeSearchPage.tsx";
import {UserAdminPage} from "./pages/UserAdminPage.tsx";
import {LogPage} from "./pages/LogPage.tsx";
import {TypePage} from "./pages/TypePage.tsx";
import {PeldanyPage} from "./pages/PeldanyPage.tsx";
import {SinglePeldanyPage} from "./pages/SinglePeldanyPage.tsx";
import {UserPage} from "./pages/UserPage.tsx";
import {RendelesPage} from "./pages/RendelesPage.tsx";
import {LoginPage} from "./pages/LoginPage.tsx";
import {NotFoundPage} from "./pages/NotFoundPage.tsx";
import {MyPage} from "./pages/MyPage.tsx";

function App() {
        //Only login should be available for not logged in users
  return (
      <Routes>
              <Route path="/login" element={<LoginPage/>}/>

              {/*Everything wrapped in this requires login*/}
              <Route element={<ProtectedRoute/>}>
                <Route path="/" element={<TypeSearchPage/>} />
                <Route path="/type/:typeId" element={<TypePage/>} />
                <Route path="/peldany/:peldanyTypeId" element={<PeldanyPage/>} />
                <Route path="/single/:peldanyId" element={<SinglePeldanyPage/>} />
                <Route path="/useradmin" element={<UserAdminPage/>}/>
                <Route path="/user/:userId" element={<UserPage/>}/>
                <Route path="/me" element={<MyPage/>}/>
                <Route path="/rendeles/:rendelesId" element={<RendelesPage/>}/>
                <Route path="/log" element={<LogPage/>}/>
                <Route path="/*" element={<NotFoundPage/>}/>
        </Route>
      </Routes>
  )
}

export default App
