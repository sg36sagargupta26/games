package com.example.tictactoe_backend.model;

import lombok.Data;

@Data
public class GameState {
    private String[] board;
    private String currentPlayer;
    private String winner;
    private boolean isDraw;

    public GameState() {
        this.board = new String[9];
        this.currentPlayer = "X";
        this.winner = null;
        this.isDraw = false;
    }
}
