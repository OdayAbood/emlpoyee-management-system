import Raact , {useContext , useEffect} from 'react'
import IndexDash from './dashboard/IndexDash';
import UserContextProvider , {userContext} from './context/userContext';
// import IndexUi from './UI/IndexUi';
import Home from './components/Home';



function App() {

  const {user , checkIfuser} = useContext(userContext);

  useEffect(()=>{
    checkIfuser();
    // console.log(user);
  },[user])

  return (
    <div className="App flex">     
    <UserContextProvider>
      {user ? ((user.role === "user" || user.role === "firedemployee") ? (<Home/>) : (<IndexDash/>)) : (<Home/>)}
      {/* <SignIn/>
      <NewLeave/> */}
    </UserContextProvider>
    </div>
  );
}

export default App