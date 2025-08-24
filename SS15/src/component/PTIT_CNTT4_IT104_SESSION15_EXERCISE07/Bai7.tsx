import {Component}from 'react'
interface ClockState {
    time: Date;
}
export default class Clock extends Component<{}, ClockState> {
    private timerID?: number;
    constructor(props: {}) {
        super(props);
        this.state = { 
            time: new Date() 
        };
    }
    componentDidMount(): void {
        this.timerID = window.setInterval(() => {
            this.setState({ time: new Date()})
        }, 1000);
    }
    componentWillUnmount(): void {
        if (this.timerID) {
            clearInterval(this.timerID);
        }
    }
  render() {
    const { time } = this.state;
    const hours = time.getHours().toString().padStart(2, '0');
    const minutes = time.getMinutes().toString().padStart(2, '0');
    const seconds = time.getSeconds().toString().padStart(2, '0');
      return (
        <div style={{fontSize: '20px', fontWeight: 'bold'}}>
            Thời gian hiện tai: {hours}:{minutes}:{seconds}
        </div>
      );
  }
}
