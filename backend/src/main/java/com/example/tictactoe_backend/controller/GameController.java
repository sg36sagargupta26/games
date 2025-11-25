package com.example.tictactoe_backend.controller;

import com.example.tictactoe_backend.model.GameState;
import com.example.tictactoe_backend.model.Move;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class GameController {

    private GameState gameState = new GameState();

    @MessageMapping("/move")
    @SendTo("/topic/game")
    public GameState makeMove(Move move) {
        if (gameState.getWinner() != null || gameState.isDraw() || gameState.getBoard()[move.getIndex()] != null) {
            return gameState;
        }

        if (move.getPlayer().equals(gameState.getCurrentPlayer())) {
            gameState.getBoard()[move.getIndex()] = move.getPlayer();
            checkWinner();
            if (gameState.getWinner() == null && !gameState.isDraw()) {
                gameState.setCurrentPlayer(gameState.getCurrentPlayer().equals("X") ? "O" : "X");
            }
        }
        return gameState;
    }

    @MessageMapping("/reset")
    @SendTo("/topic/game")
    public GameState reset() {
        gameState = new GameState();
        return gameState;
    }

    private void checkWinner() {
        String[] b = gameState.getBoard();
        int[][] lines = {
                { 0, 1, 2 }, { 3, 4, 5 }, { 6, 7, 8 },
                { 0, 3, 6 }, { 1, 4, 7 }, { 2, 5, 8 },
                { 0, 4, 8 }, { 2, 4, 6 }
        };

        for (int[] line : lines) {
            if (b[line[0]] != null && b[line[0]].equals(b[line[1]]) && b[line[0]].equals(b[line[2]])) {
                gameState.setWinner(b[line[0]]);
                return;
            }
        }

        boolean full = true;
        for (String s : b) {
            if (s == null) {
                full = false;
                break;
            }
        }
        if (full) {
            gameState.setDraw(true);
        }
    }
}
