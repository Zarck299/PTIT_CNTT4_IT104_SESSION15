import {Component} from 'react'
type Form = {
    email: string;
}
export default class Exercise01 extends Component<{}, Form> {
    constructor(props: {}) {
        super(props);
        this.state = {
            email: ''
        };
    }
    handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const email = (event.target as HTMLFormElement).email.value;
        this.setState({ email });
        console.log('Email submitted:', email);
    }          
  render(){
      return (
        <div>
            <h1>Form</h1>
            <form onSubmit={this.handleSubmit}>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" />
                <button>Submit</button>
            </form>
            <p>Enter your email above and click submit.</p>
        </div>
      )
  }
}
