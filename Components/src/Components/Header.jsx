
// THIS IS FUNTIONAL COMPONENT// props is default parameter of component that comes from differnet component
function  Header(props){
    console.log(props);
    return(
        <header>
        <h4 style={{color:"orange",textAlign:"center"}}> HI i'm  funtional componenet for TODO LIST yes im from different file . i,m header component created and called in app.jsx   </h4>
        </header>
    )
}
export default Header;