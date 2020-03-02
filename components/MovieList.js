import React, { memo } from 'react'
import PropTypes from 'prop-types'

import MovieCard from './MovieCard'

const MovieList = memo(({ movies }) =>
  movies.map((movie, index) => (
    <div className='col-lg-4 col-md-6 mb-4' key={index}>
      <MovieCard
        name={movie.name}
        image={movie.image}
        description={movie.description}
        rating={movie.rating}
      />
    </div>
  ))
)

MovieList.displayName = 'MovieList'
MovieList.propTypes = {
  movies: PropTypes.array,
}

export default MovieList
