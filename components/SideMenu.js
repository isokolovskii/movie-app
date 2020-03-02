import React, { memo } from 'react'

const SideMenu = memo(() => (
  <>
    <h1 className='my-4'>Shop Name</h1>
    <div className='list-group'>
      <a href='#' className='list-group-item'>
        Category 1
      </a>
      <a href='#' className='list-group-item'>
        Category 2
      </a>
      <a href='#' className='list-group-item'>
        Category 3
      </a>
    </div>
  </>
))

SideMenu.displayName = 'SideMenu'

export default SideMenu
