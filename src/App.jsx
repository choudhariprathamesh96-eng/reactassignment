import './App.css'

import Usestate from './components/usestate.jsx'
import Userprofile from './components/userprofile.jsx'
import Feedback from './components/feedback.jsx'
import Laptop from './components/laptop.jsx'
import color from './components/color.jsx'
import Color from './components/color.jsx'


function App() {

  return (
    <>
      <section id="center">

        <h1>React Components</h1>

        <div className="hero">

          <Usestate />

          <Userprofile />

          <Feedback />

          <Laptop />

          <Color />

        </div>

      </section>
    </>
  )
}

export default App