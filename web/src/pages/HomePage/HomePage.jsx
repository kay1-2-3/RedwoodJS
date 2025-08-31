// // import { Link, routes } from '@redwoodjs/router'
// import { Metadata } from '@redwoodjs/web'

// const HomePage = () => {
//   return (
//     <>
//       <Metadata title="Home" description="Home page" />

//       <h1>HomePage</h1>
//       <p>
//         Find me in <code>./web/src/pages/HomePage/HomePage.jsx</code>
//       </p>
//       {/*
//            My default route is named `home`, link to me with:
//            `<Link to={routes.home()}>Home</Link>`
//         */}
//     </>
//   )
// }

// export default HomePage

import React from 'react'

import { Link, routes } from '@redwoodjs/router'

const HomePage = () => {
  return (
    <div>
      <h1>Welcome to a testing environment!</h1>
      <p>A different page than the default Redwood.</p>

      <nav>
        <ul>
          <li>
            <Link to={routes.about()}>About</Link>
          </li>
          <li>
            <Link to={routes.contact()}>Contact</Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default HomePage
