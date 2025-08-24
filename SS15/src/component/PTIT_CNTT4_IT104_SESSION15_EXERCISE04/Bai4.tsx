import { Component} from 'react'
type ProgressForm = {
    progress: number;
    found: boolean;
}
export default class Progress extends Component<{}, ProgressForm> {
    constructor(props: {}) {
        super(props);
        this.state = {
            progress: 0,
            found: false,
        };
    }

    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(event.target.value, 10);
        this.setState({ progress: value, found: true });
    }

    handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        console.log('Progress submitted:', this.state.progress);
    }
  render() {
    return (
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <h2>
            Progress:{" "}
            {this.state.found ? `${this.state.progress}%` : "No progress selected"}
        </h2>
        <form onSubmit={this.handleSubmit}>
            <label htmlFor="progress">Select Progress: </label>
            <input
                type="range"
                id="progress"
                name="progress"
                min="0"
                max="100"
                value={this.state.progress}
                onChange={this.handleChange}
            />
            <button type="submit">Submit</button>
        </form>
      </div>
    )
    }  
}
