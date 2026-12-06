import React from "react";

class Search extends React.Component {
    state = {
        search: "",
        select: ""
    };
    handleEnter = (event) => {
        if (event.key === "Enter") {
            this.props.onKeyDown(this.state.search, this.state.select);
        }
    };
    handleChange = (event) => {
        this.setState({ [event.target.name]: event.target.value }, () =>
            this.props.onKeyDown(this.state.search, this.state.select)
        );
    };
    render() {
        return (
            <div className="row">
                <div className="input-field">
                    <input
                        placeholder="Search"
                        id="email_inline"
                        type="search"
                        className="validate"
                        value={this.state.search}
                        onChange={(event) => this.setState({ search: event.target.value })}
                        onKeyDown={(event) => this.handleEnter(event)}
                    />
                    <button className="btn search-btn" onClick={() => this.props.onKeyDown(this.state.search, this.state.select)}>
                        Search
                    </button>
                    <form action="#">
                        <p>
                            <label>
                                <input
                                    className='with-gap'
                                    type="radio"
                                    name="select"
                                    value=""
                                    onChange={this.handleChange}
                                    checked={this.state.select === ""}
                                />
                                <span>All</span>
                            </label>
                        </p>

                        <p>
                            <label>
                                <input
                                    type="radio"
                                    className='with-gap'
                                    name="select"
                                    value="movie"
                                    onChange={this.handleChange}
                                    checked={this.state.select === "movie"}
                                />
                                <span>Movie</span>
                            </label>
                        </p>
                        <p>
                            <label>
                                <input
                                    className="with-gap"
                                    type="radio"
                                    name="select"
                                    value="series"
                                    onChange={this.handleChange}
                                    checked={this.state.select === "series"}
                                />
                                <span>Series</span>
                            </label>
                        </p>
                    </form>
                </div>
            </div>
        );
    }
}

export { Search };
