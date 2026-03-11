document.addEventListener('DOMContentLoaded', () => {
    // Game State
    let playerScore = 0;
    let computerScore = 0;
    let isGameOver = false;

    // DOM Elements
    const playerScoreSpan = document.getElementById('player-score');
    const computerScoreSpan = document.getElementById('computer-score');
    const gameMessage = document.getElementById('game-message');
    const errorMessage = document.getElementById('error-message');
    const gameResultDiv = document.getElementById('game-result');
    const playerChoiceEmoji = document.getElementById('player-choice-emoji');
    const computerChoiceEmoji = document.getElementById('computer-choice-emoji');
    const resetBtn = document.getElementById('reset-btn');
    const choicesDiv = document.querySelector('.choices');
    const choiceButtons = document.querySelectorAll('.choice-btn');

    // Constants defining game rules: what beats what, and UI text/emoji
    const CHOICES = {
        rock: { name: 'Rock', emoji: '🪨', beats: 'scissors' },
        paper: { name: 'Paper', emoji: '📄', beats: 'rock' },
        scissors: { name: 'Scissors', emoji: '✂️', beats: 'paper' }
    };
    const WINNING_SCORE = 5;

    // Initialize Game
    function init() {
        try {
            // Add event listeners to choice buttons
            choiceButtons.forEach(button => {
                button.addEventListener('click', () => {
                    if (!isGameOver) {
                        playRound(button.id);
                    }
                });
            });

            // Add event listener to reset button
            resetBtn.addEventListener('click', resetGame);

            console.log("Game initialized successfully.");
        } catch (error) {
            handleError("Failed to initialize the game. Please try refreshing the page.", error);
        }
    }

    // Main Game Logic
    function playRound(playerSelection) {
        try {
            // Clear any previous errors
            clearError();

            // Validate player selection
            if (!CHOICES[playerSelection]) {
                throw new Error(`Invalid choice: ${playerSelection}`);
            }

            const computerSelection = getComputerChoice();

            // Display choices
            displayChoices(playerSelection, computerSelection);

            // Determine winner
            const result = determineWinner(playerSelection, computerSelection);

            // Update score and UI
            updateScore(result);
            displayResult(result, playerSelection, computerSelection);

            // Check for game over
            checkGameOver();

        } catch (error) {
            handleError("Oops! Something went wrong during that round.", error);
        }
    }

    function getComputerChoice() {
        const choiceKeys = Object.keys(CHOICES);
        const randomIndex = Math.floor(Math.random() * choiceKeys.length);
        return choiceKeys[randomIndex];
    }

    function determineWinner(player, computer) {
        if (player === computer) {
            return 'tie';
        }
        if (CHOICES[player].beats === computer) {
            return 'player';
        }
        return 'computer';
    }

    // UI Updates
    function displayChoices(player, computer) {
        gameResultDiv.classList.remove('hidden');
        playerChoiceEmoji.textContent = CHOICES[player].emoji;
        computerChoiceEmoji.textContent = CHOICES[computer].emoji;

        // Add a small animation effect
        playerChoiceEmoji.style.animation = 'none';
        computerChoiceEmoji.style.animation = 'none';
        setTimeout(() => {
            playerChoiceEmoji.style.animation = 'fadeIn 0.3s ease';
            computerChoiceEmoji.style.animation = 'fadeIn 0.3s ease';
        }, 10);
    }

    function updateScore(winner) {
        if (winner === 'player') {
            playerScore++;
            playerScoreSpan.textContent = playerScore;
        } else if (winner === 'computer') {
            computerScore++;
            computerScoreSpan.textContent = computerScore;
        }
    }

    function displayResult(result, player, computer) {
        // Remove previous status classes
        gameMessage.className = '';

        const playerName = CHOICES[player].name;
        const compName = CHOICES[computer].name;

        if (result === 'tie') {
            gameMessage.textContent = `It's a Tie! Both chose ${playerName}.`;
            gameMessage.classList.add('draw-text');
        } else if (result === 'player') {
            gameMessage.textContent = `You Win! ${playerName} beats ${compName}.`;
            gameMessage.classList.add('win-text');
        } else {
            gameMessage.textContent = `You Lose! ${compName} beats ${playerName}.`;
            gameMessage.classList.add('lose-text');
        }
    }

    function checkGameOver() {
        if (playerScore === WINNING_SCORE || computerScore === WINNING_SCORE) {
            isGameOver = true;

            // Hide choices, show reset button
            choicesDiv.classList.add('hidden');
            resetBtn.classList.remove('hidden');

            // Announce final winner
            gameMessage.className = ''; // Reset classes
            if (playerScore === WINNING_SCORE) {
                gameMessage.textContent = '🎉 Congratulations! You won the game! 🎉';
                gameMessage.classList.add('win-text');
            } else {
                gameMessage.textContent = '💀 Game Over. The computer won. 💀';
                gameMessage.classList.add('lose-text');
            }
        }
    }

    function resetGame() {
        try {
            // Reset state
            playerScore = 0;
            computerScore = 0;
            isGameOver = false;

            // Reset UI
            playerScoreSpan.textContent = '0';
            computerScoreSpan.textContent = '0';
            gameMessage.textContent = 'Choose your weapon!';
            gameMessage.className = '';
            gameResultDiv.classList.add('hidden');
            choicesDiv.classList.remove('hidden');
            resetBtn.classList.add('hidden');
            clearError();

        } catch (error) {
            handleError("Could not reset the game.", error);
        }
    }

    // Error Handling
    function handleError(userFriendlyMessage, actualError) {
        console.error("Application Error:", actualError);
        errorMessage.textContent = userFriendlyMessage;
        errorMessage.classList.remove('hidden');

        // Disable gameplay if a serious error occurs
        if(!isGameOver) {
             choicesDiv.style.pointerEvents = 'none';
             choicesDiv.style.opacity = '0.5';
        }
    }

    function clearError() {
        errorMessage.textContent = '';
        errorMessage.classList.add('hidden');
        choicesDiv.style.pointerEvents = 'auto';
        choicesDiv.style.opacity = '1';
    }

    // Start the app
    init();
});
