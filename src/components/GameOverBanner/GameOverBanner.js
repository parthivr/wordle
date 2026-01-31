import React from 'react';

function GameOverBanner({ gameStatus, answer, guessNum }) {
  if(gameStatus === 'won') {
    return (
      <div className="happy banner">
        <p>
          <strong>Congratulations!</strong> Got it in{' '}
          <strong>{guessNum} {guessNum === 1 ? 'guess' : 'guesses'}</strong>.
        </p>
      </div>
    );
  } else if (gameStatus === 'lost') {
    return (
      <div className="sad banner">
        <p>
          Sorry, the correct answer is <strong>{answer}</strong>.
        </p>
      </div>
    );
  } else {
    return null;
  }
}

export default GameOverBanner;
