import "../style.css"
function Header({title,img=""}){
const headerElem= img===""?<header className="Header">{title}</header>:<header className="Header">{title}<img className="img-Header" src={img} alt="icon"></img></header>;

    return(headerElem)
}

export default Header;