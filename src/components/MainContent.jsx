import React from "react"
export default class MainContent extends React.Component{
    state = {
        counter: 0
    }

    handleIncrement = () =>{
        this.setState(prevState=>({
            counter: prevState.counter+1
        }))
    }

    handleDecrement = () =>{
        this.setState(prevState=>({
            counter: prevState.counter-1
        }))
    }

    render(){
        return(
            <div className="div-maincontent" >
                <button onClick={this.handleDecrement} type="button">Decrement</button>
                <p>Count: {this.state.counter}</p>
                <button onClick={this.handleIncrement} type="button">Increment</button>
                
            </div>
        )
    }
}