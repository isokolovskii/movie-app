import React from 'react'

import MovieCard from './MovieCard'

const MovieList = () => (
  <>
    <div className='col-lg-4 col-md-6 mb-4'>
      <MovieCard
        title='Item One'
        price={24.99}
        description='Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur!'
        image='http://placehold.it/700x400'
      />
    </div>
    <div className='col-lg-4 col-md-6 mb-4'>
      <MovieCard
        title='Item Two'
        price={24.99}
        description='Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur!'
        image='http://placehold.it/700x400'
      />
    </div>
    <div className='col-lg-4 col-md-6 mb-4'>
      <MovieCard
        title='Item Two'
        price={24.99}
        description='Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur!'
        image='http://placehold.it/700x400'
      />
    </div>
    <div className='col-lg-4 col-md-6 mb-4'>
      <MovieCard
        title='Item Three'
        price={24.99}
        description='Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur!'
        image='http://placehold.it/700x400'
      />
    </div>
    <div className='col-lg-4 col-md-6 mb-4'>
      <MovieCard
        title='Item Four'
        price={24.99}
        description='Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur!'
        image='http://placehold.it/700x400'
      />
    </div>
    <div className='col-lg-4 col-md-6 mb-4'>
      <MovieCard
        title='Item Five'
        price={24.99}
        description='Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur!'
        image='http://placehold.it/700x400'
      />
    </div>
    <div className='col-lg-4 col-md-6 mb-4'>
      <MovieCard
        title='Item Six'
        price={24.99}
        description='Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur!'
        image='http://placehold.it/700x400'
      />
    </div>
  </>
)

export default MovieList
