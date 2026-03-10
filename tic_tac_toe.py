import random
import time

class TicTacToe:
    def __init__(self):
        # The board is represented by a list of 9 strings, initially spaces.
        self.board = [' '] * 9
        self.human = 'X'
        self.computer = 'O'

    def print_board(self):
        """Displays the board clearly using ASCII characters."""
        print("\n")
        print(f" {self.board[0]} | {self.board[1]} | {self.board[2]} ")
        print("---+---+---")
        print(f" {self.board[3]} | {self.board[4]} | {self.board[5]} ")
        print("---+---+---")
        print(f" {self.board[6]} | {self.board[7]} | {self.board[8]} ")
        print("\n")

    def print_instructions(self):
        """Displays instructions for playing."""
        print("Welcome to Tic-Tac-Toe!")
        print("You will play as 'X' against the Computer ('O').")
        print("To make a move, enter a number from 1 to 9 corresponding to the board positions below:")
        print("\n")
        print(" 1 | 2 | 3 ")
        print("---+---+---")
        print(" 4 | 5 | 6 ")
        print("---+---+---")
        print(" 7 | 8 | 9 ")
        print("\n")

    def available_moves(self):
        """Returns a list of indices representing available moves."""
        return [i for i, cell in enumerate(self.board) if cell == ' ']

    def check_winner(self, player):
        """Checks if the given player has won the game."""
        win_conditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], # Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], # Columns
            [0, 4, 8], [2, 4, 6]             # Diagonals
        ]
        for condition in win_conditions:
            if all(self.board[i] == player for i in condition):
                return True
        return False

    def is_tie(self):
        """Checks if the game is a tie."""
        return ' ' not in self.board and not self.check_winner(self.human) and not self.check_winner(self.computer)

    def human_turn(self):
        """Handles the human player's turn with error catching and validation."""
        while True:
            try:
                move = input("Enter your move (1-9): ")
                move_idx = int(move) - 1

                if move_idx < 0 or move_idx > 8:
                    print("Oops! Please enter a number between 1 and 9.")
                    continue

                if self.board[move_idx] != ' ':
                    print("That cell is already occupied! Please choose an empty cell.")
                    continue

                self.board[move_idx] = self.human
                break
            except ValueError:
                print("Invalid input! Please enter a valid integer from 1 to 9.")

    def computer_turn(self):
        """Handles the computer's turn using simple AI logic."""
        print("Computer is thinking...")
        time.sleep(1) # Add a slight delay for realism

        # AI Logic:
        # 1. Check if computer can win
        for move in self.available_moves():
            self.board[move] = self.computer
            if self.check_winner(self.computer):
                return # Keep this move
            self.board[move] = ' ' # Undo if not winning

        # 2. Check if human can win, and block them
        for move in self.available_moves():
            self.board[move] = self.human
            if self.check_winner(self.human):
                self.board[move] = self.computer
                return # Block
            self.board[move] = ' ' # Undo if not blocking

        # 3. Try to take the center
        if 4 in self.available_moves():
            self.board[4] = self.computer
            return

        # 4. Try to take corners
        corners = [0, 2, 6, 8]
        available_corners = [c for c in corners if c in self.available_moves()]
        if available_corners:
            move = random.choice(available_corners)
            self.board[move] = self.computer
            return

        # 5. Take any remaining available edge
        edges = [1, 3, 5, 7]
        available_edges = [e for e in edges if e in self.available_moves()]
        if available_edges:
            move = random.choice(available_edges)
            self.board[move] = self.computer
            return

    def play(self):
        """Main game loop."""
        self.print_instructions()
        self.print_board()

        while True:
            # Human Turn
            self.human_turn()
            self.print_board()

            if self.check_winner(self.human):
                print("Congratulations! You won the game!")
                break
            if self.is_tie():
                print("It's a tie! Good game.")
                break

            # Computer Turn
            self.computer_turn()
            self.print_board()

            if self.check_winner(self.computer):
                print("The Computer wins! Better luck next time.")
                break
            if self.is_tie():
                print("It's a tie! Good game.")
                break

if __name__ == "__main__":
    game = TicTacToe()
    game.play()
