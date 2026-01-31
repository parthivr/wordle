import React from 'react';

function GuessInput({ gameStatus, handleSubmitGuess }) {
  const [guess, setGuess] = React.useState('');
  const [error, setError] = React.useState('');

  function handleSubmit(event) {
    event.preventDefault();
    
    if (guess.length < 5) {
      setError('Please enter at least 5 characters');
      return;
    }
    
    console.log('You guessed:', {guess});
    setError('');
    handleSubmitGuess(guess);
    setGuess('');
  }
  return (
    <form onSubmit={handleSubmit} className="guess-input-wrapper">
      <label htmlFor="guess-input">Enter guess:</label>
      <input 
        required
        disabled={gameStatus !== 'playing'}
        minLength={5}
        maxLength={5}
        value={guess} 
        id="guess-input" 
        type="text" 
        onChange= {
          e => {
            setGuess(e.target.value.toLocaleUpperCase())
            const nextGuess = e.target.value.toLocaleUpperCase();
            setGuess(nextGuess);
        }} />
      {error && <p style={{ color: 'red', marginTop: '8px' }}>{error}</p>}
    </form>
  )
}

export default GuessInput;
