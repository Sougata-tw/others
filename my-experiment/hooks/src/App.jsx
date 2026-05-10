import { useState } from 'react'
import {Outlet} from 'react-router'

import './App.css'
import { Header,Footer,Container } from './components'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Container >
      Todo:<Outlet />
      </Container>
      <Footer />
    </>
  )
}

export default App
