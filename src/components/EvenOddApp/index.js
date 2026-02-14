// Write your code here
import {Component} from 'react'

import './index.css'

class EvenOddApp extends Component {
  state = {count: 0}

  onIncrement = () => {
    this.setState(prevState => {
      let randomNum = Math.random() * 100
      return {
        count: prevState.count + Math.ceil(randomNum),
      }
    })
  }

  render() {
    const {count} = this.state
    return (
      <div className="bg-container">
        <div className="main-container">
          <h1 className="heading">Count {count}</h1>
          <p className="desc">
            {count % 2 === 0 ? 'Count is Even' : 'Count is Odd'}
          </p>
          <button className="button" type="button" onClick={this.onIncrement}>
            Increment
          </button>
          <p className="desc-note">
            *Increase By Random Number Between 0 to 100
          </p>
        </div>
      </div>
    )
  }
}
export default EvenOddApp
