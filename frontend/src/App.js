import Raact , {useContext , useEffect} from 'react'
import IndexDash from './dashboard/IndexDash';
import UserContextProvider , {userContext} from './context/userContext';
// import IndexUi from './UI/IndexUi';
import Home from './components/Home';
import NotFound from './components/NotFound';
import Banded from './components/Banded';
import WidthErr from './components/WidthErr';



function App() {

  const {user , checkIfuser} = useContext(userContext);

  useEffect(()=>{
    checkIfuser();
    // console.log(user);
  },[user])

  return (
    <div className="App flex">     
    <UserContextProvider>
      {
        window.innerWidth >= 1360 ? (
          user ? (user.banded === false ? ((user.role === "user" || user.role === "firedemployee") ? (<Home/>) : (<IndexDash/>)) : (<Banded/>)) : (<Home/>)
        ):(
          <WidthErr/>
        )
      }
      
      {/* <SignIn/>
      <NewLeave/> */}
     </UserContextProvider>

    </div>
  );
}

export default App