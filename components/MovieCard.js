import React from 'react'
import PropTypes from 'prop-types'

const MovieCard = ({ title, price, description, image }) => (
  <div className='card h-100'>
    <a href='#'>
      <img className='card-img-top' src={image} alt='' />
    </a>
    <div className='card-body'>
      <h4 className='card-title'>
        <a href='#'>{title}</a>
      </h4>
      <h5>${price}</h5>
      <p className='card-text'>{description}</p>
    </div>
    <div className='card-footer'>
      <small className='text-muted'>&#9733; &#9733; &#9733; &#9733; &#9734;</small>
    </div>
  </div>
)

MovieCard.propTypes = {
  title: PropTypes.string,
  price: PropTypes.number,
  description: PropTypes.string,
  image: PropTypes.string,
}

export default MovieCard
