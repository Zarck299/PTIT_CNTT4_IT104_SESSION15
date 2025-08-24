import {Component} from 'react'
type DateForm = {
    date: Date;
    found: boolean;
}    
export default class DateInfo extends Component<{}, DateForm> {
    constructor(props: {}){
        super(props);
        this.state = {
            date: new Date(),
            found: false,
        }
    }
    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ date: new Date(event.target.value) });
        this.setState({ found: true });
    }
    handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        console.log('Selected date:', this.state.date);
    }
  render() {
      return (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <h2>
                Selected Date:{" "}
                {this.state.found ? this.state.date.toLocaleDateString() : "No date selected"}
            </h2>    
            <form action="" onSubmit={this.handleSubmit}>
                <label htmlFor="date">Select Date: </label>
                <input
                    type="date"
                    id="date"
                    name="date"
                    onChange={this.handleChange}
                />
                <button type="submit">Submit</button>
            </form>
        </div>
      )
  }
}
