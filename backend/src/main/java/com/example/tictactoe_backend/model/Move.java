package com.example.tictactoe_backend.model;

import lombok.Data;

@Data
public class Move {
    private int index;
    private String player;
}
