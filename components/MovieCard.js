import React, { memo } from 'react'
import PropTypes from 'prop-types'

const shorten = (text, maxLength = 100) =>
  text && text.length >= maxLength ? text.substr(0, maxLength).trim() + '...' : text

const MovieCard = memo(({ name, image, description, rating }) => (
  <div className='card h-100'>
    <a href='#'>
      <img className='card-img-top' src={image} alt='' />
    </a>
    <div className='card-body'>
      <h4 className='card-title'>
        <a href='#'>{name}</a>
      </h4>
      <p className='card-text'>{shorten(description, 100)}</p>
    </div>
    <div className='card-footer'>
      <small className='text-muted'>{rating}</small>
    </div>
  </div>
))

MovieCard.displayName = 'MovieCard'
MovieCard.propTypes = {
  name: PropTypes.string,
  image: PropTypes.string,
  description: PropTypes.string,
  rating: PropTypes.number,
}

export default MovieCard
