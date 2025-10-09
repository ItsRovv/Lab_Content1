
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,
      handleLike:() => {
        this.setState((prevState) => ({
          likes: prevState.likes + 1
        }));
        },

      handleDislike:() => {
        this.setState((prevState) => ({
        dislikes: prevState.dislikes + 1
        }));
        }
      }

    };
  
  render() {
    return (
      <>
      <div className= 'content-rating'>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis, unde? Tenetur ipsum a corrupti laborum itaque labore delectus libero tempore officiis? Maiores ex soluta suscipit! Est quasi natus vel voluptas?
        </p>
            <div className='rating-buttons'>
              <button className="like-button" onClick={this.state.handleLike}>
                like ({this.state.likes})
              </button>
              <button className="dislike-button" onClick={this.state.handleDislike}>
                Dislike ({this.state.dislikes})
              </button>
            </div>
      </div>
      </>
    );
  }
}

export default ContentRating;
