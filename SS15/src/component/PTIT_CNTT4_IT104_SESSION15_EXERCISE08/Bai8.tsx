import {Component}from 'react'
interface CounterState{
    count:number;
}
export default class Counter extends Component<{}, CounterState>{
    private timerID?: number;
    constructor(props:{}){
        super (props);
        this.state={
        count:0
        }
    }
    componentDidMount() {
    this.timerID = window.setInterval(() => {
      this.setState((prevState) => ({
        count: prevState.count >= 10 ? 0 : prevState.count + 1,
      }));
    }, 1000);
  }
  componentWillUnmount() {
    clearInterval(this.timerID);
  }
  render() {
    return (
      <div style={{fontSize: '20px', fontWeight: 'bold'}}>
        Count: {this.state.count}
      </div>
    )
  }
}
