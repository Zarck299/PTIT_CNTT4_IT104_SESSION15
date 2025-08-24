import React, {Component}from 'react'
type ColorForm = {
    color: string;
    found: boolean
}
export default class Exercise02 extends Component<{}, ColorForm> {
    constructor(props: {}){
        super(props);
        this.state = {
            color: '',
            found: false,
        };
    }
    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
           this.setState({ color: event.target.value });
           this.setState({ found: true, color: event.target.value });
    }
    handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        this.setState({ found: true });
    }    
    render(){
          return (
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
                <h2>
                    Color:{" "}
                    {this.state.found ? this.state.color : ""}
                </h2>
                <form onSubmit={this.handleSubmit}>
                    <label htmlFor="color">Color: </label>
                    <input
                        type="color"
                        id="color"
                        name="color"
                        value={this.state.color}
                        onChange={this.handleChange}/>
                    <button type="submit">Submit</button>
                </form>    
            </div>
          )
    }
}