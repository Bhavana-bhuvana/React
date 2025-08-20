// THIS IS CLASS COMPONENT 

// import { Component } from "react"
import React from "react";
class Footer extends React.Component{

// class Footer extends Component{
    // this methed is there in class  default
    render(){
        console.log(this.props)
        return(
            <footer>
                <h2> footer  a CLASS component  created in different file and called in app.js </h2>
            </footer>
        )
    }
}
export default Footer