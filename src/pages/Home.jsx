// SearchBar.jsx
// 1. accept query and onQueryChange as props
// 2. render a div.search-bar containing a controlled input
//    - value bound to query
//    - onChange calls onQueryChange with e.target.value
//    - placeholder: "Search for a country..."
//    - aria-label for accessibility

// Home.jsx
import { useState } from 'react'
import SearchBar from '../components/SearchBar'

function Home() {
  // 3. declare query state, initialise to empty string
  return (
    // 4. div.home
    //    - SearchBar — pass query and the setter as props
    //    - p.home__placeholder — "Start searching to explore countries."
    <></>
  )
}
export default Home