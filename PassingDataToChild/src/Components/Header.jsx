
// THIS IS FUNTIONAL COMPONENT// props is default parameter of component that comes from differnet component
function  Header(props){
    console.log(props);
    return(
        <header>
        <h4 style={{color:"orange",textAlign:"center"}}> Header  </h4>
        </header>
    )
}
export default Header;