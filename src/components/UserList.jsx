import React from "react";
import avatar1 from "../images/Avatar1.png"
import avatar2 from "../images/Avatar2.jpg"
import "./UserCard";
import UserCard from "./UserCard";
export default class UserList extends  React.Component{
    state = {
        users: [],
        currentUser: {
            id: 0, 
            name: "",
            age: "",
            avatar: avatar1
        }
    }
     avatars = [avatar1,avatar2];

    handleNameChange = (e) =>{
        this.setState(prevState=>({
            currentUser : {
                ...prevState.currentUser,
                id: prevState.currentUser.id+1,
                name: e.target.value
            }
        })
        );
     };
    handleAgeChange = (e) =>{
        this.setState(prevState=>({
            currentUser : {
                ...prevState.currentUser,
                age: e.target.value
            }
        })
        );
     };
    handleAvatarChange = (e) =>{
        this.setState(prevState=>({
            currentUser : {
                ...prevState.currentUser,
                avatar: e.target.value
            }
        })
        );
     };
     handleAddUserCard = (e) =>{
        e.preventDefault();



        this.setState(prevState=>({
            users: [...prevState.users,prevState.currentUser],
            currentUser: {
                id: prevState.currentUser.id,
                name: "",
                age: "",
                avatar: avatar1
            }
        }))
     }
    render(){
        return(<>
        <form className="formInput-userlist">
            Name: <input type="text" onChange={(e)=>this.handleNameChange(e)} value={this.state.currentUser.name} required/><br />
            Age: <input type="number" onChange={(e)=>this.handleAgeChange(e)} value={this.state.currentUser.age} required/><br />
            <select onChange={(e)=>this.handleAvatarChange(e)}>
                {this.avatars.map((av,i) => <option key={i} value={av}>Avatar {i + 1}</option>)}
            </select><br />
            <button onClick={(e)=>this.handleAddUserCard(e)} type="submit">Add user</button>
        </form>
        <h3 className="h3-userlist" >Список пользователей:</h3>
        <div className="div-userlist">
            {this.state.users.map(us=>(
                <UserCard key={us.id} name={us.name} age={us.age} avatar={us.avatar}/>
            ))}
        </div>
        </>)
    }
}