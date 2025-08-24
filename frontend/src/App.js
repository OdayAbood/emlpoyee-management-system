import Raact , {useContext , useEffect} from 'react'
import IndexDash from './dashboard/IndexDash';
import UserContextProvider , {userContext} from './context/userContext';
// import IndexUi from './UI/IndexUi';
import Home from './components/Home';
import NotFound from './components/NotFound';
import Banded from './components/Banded';



function App() {

  const {user , checkIfuser} = useContext(userContext);

  useEffect(()=>{
    checkIfuser();
    // console.log(user);
  },[user])

  return (
    <div className="App flex">     
    <UserContextProvider>
      {user ? (user.banded === false ? ((user.role === "user" || user.role === "firedemployee") ? (<Home/>) : (<IndexDash/>)) : (<Banded/>)) : (<Home/>)}
      {/* <SignIn/>
      <NewLeave/> */}
     </UserContextProvider>

    </div>
  );
}

export default App