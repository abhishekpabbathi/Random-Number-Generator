// Write your code here
import {Component} from 'react'

import './index.css'

class RandomNumberGenerator extends Component {
  state = {count: 0, newCount : 0 ,}

  incrementButton = () => {
    
    const randomNumber = Math.floor(Math.random() * 101)
    this.setState(prevState => ({
      count: prevState.count + randomNumber  ,
      newCount: randomNumber 
      
    })
    )
  }

  render() {
    const { newCount} = this.state
    return (
      <div className="bg-container">
        <div className="card-container">
          <h1 className="heading">Random Number</h1>
          <p className="para">
            Generate a random number in the range of 0 to 100
          </p>
          <button onClick={this.incrementButton} className="button">Generate</button>
          <p className="heading">{newCount}</p>
        </div>
      </div>
    )
  }
}
export default RandomNumberGenerator
