import React from 'react'
import PropTypes from 'prop-types';
//default arguments
const ProductDetails = ({ deepname="Samsung", deepprice=2000, deepdesc="12gb ram 240 rom" }) => {
  return (
    <section>
      <h3>{deepname}</h3>
      <p>{deepprice}</p>
      <p>{deepdesc}</p>
    </section>
  )
}
// this is not working for react 18
// Default props
// ProductDetails.defaultProps = {
//   deepname: "Samsung",
//   deepprice: 2000,
//   deepdesc: "12GB RAM and 657 ROM"
// }

// PropTypes
ProductDetails.propTypes = {
  deepname: PropTypes.string.isRequired,
  deepprice: PropTypes.number.isRequired,
  deepdesc: PropTypes.string.isRequired
}

export default ProductDetails;