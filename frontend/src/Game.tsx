import React, { useEffect, useState } from 'react';
import { Client } from '@stomp/stompjs';
import type { IMessage } from '@stomp/stompjs';
import { Square } from './Square';

interface GameState {
    board: (string | null)[];
    currentPlayer: string;
    winner: string | null;
    isDraw: boolean;
}

export const Game: React.FC = () => {
    const [gameState, setGameState] = useState<GameState>({
        board: Array(9).fill(null),
        currentPlayer: 'X',
        winner: null,
        isDraw: false,
    });
    const [client, setClient] = useState<Client | null>(null);
    const [connected, setConnected] = useState(false);

    useEffect(() => {
        const stompClient = new Client({
            brokerURL: 'ws://localhost:8081/ws',
            onConnect: () => {
                setConnected(true);
                stompClient.subscribe('/topic/game', (message: IMessage) => {
                    const body = JSON.parse(message.body);
                    setGameState(body);
                });
            },
            onDisconnect: () => {
                setConnected(false);
            }
        });

        stompClient.activate();
        setClient(stompClient);

        return () => {
            stompClient.deactivate();
        };
    }, []);

    const handleClick = (index: number) => {
        if (client && connected && !gameState.winner && !gameState.isDraw && !gameState.board[index]) {
            client.publish({
                destination: '/app/move',
                body: JSON.stringify({ index, player: gameState.currentPlayer })
            });
        }
    };

    const resetGame = () => {
        if (client && connected) {
            client.publish({ destination: '/app/reset', body: '{}' });
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-black">
            <h1 className="text-4xl font-bold mb-8 text-blue-600">Tic Tac Toe</h1>
            <div className="mb-4 text-xl font-semibold">
                {gameState.winner ? `Winner: ${gameState.winner}` : gameState.isDraw ? "It's a Draw!" : `Current Player: ${gameState.currentPlayer}`}
            </div>
            <div className="grid grid-cols-3 gap-2 bg-gray-300 p-2 rounded-lg shadow-lg">
                {gameState.board.map((value, index) => (
                    <Square key={index} value={value} onClick={() => handleClick(index)} />
                ))}
            </div>
            <button
                className="mt-8 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                onClick={resetGame}
            >
                Reset Game
            </button>
            <div className="mt-4 text-sm text-gray-500">
                Status: {connected ? 'Connected' : 'Disconnected'}
            </div>
        </div>
    );
};
