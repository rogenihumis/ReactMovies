import React from "react";
import { Movies } from "../Movies";
import Preloader from "../Preloader";
import { Search } from "../Search";



const API_KEY = import.meta.env.VITE_API_KEY;

export default class Main extends React.Component {
    state = { movies: [], loading: true };
    getMoviesWithFetch(text, type) {
        
        fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${text}&type=${type}`)
            .then((data) => data.json())
            .then((data) => {
                
                this.setState({ movies: data.Search, loading: false });
            }).catch((err) => {
            console.error(err);
            this.setState({loading: false})
        });
    }
    componentDidMount() {
        this.getMoviesWithFetch("for", "");
    }
    getUpdateData = (text, type = "") => {
        this.setState({loading: true})
        this.getMoviesWithFetch(text, type);
    };
    render() {
        const {loading} = this.state;
        return (
            <main className="container content">
                <Search onKeyDown={this.getUpdateData}></Search>
                {loading ? <Preloader /> : <Movies posts={this.state.movies}></Movies>}
            </main>
        );
    }
}
