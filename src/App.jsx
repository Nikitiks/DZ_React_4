import Footer from "./components/Footer";
import UserList from "./components/UserList";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import icon from "./images/click.jpg"
function App() {
return(
<>
<Header title={"Header"} img={icon}/>
{/* <UserList /> */}
<MainContent/>
<Footer title={"Footer"}/>
</>
);
}

export default App
