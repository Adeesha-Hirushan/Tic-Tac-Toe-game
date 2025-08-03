                  
                                const cells = [];
                                const statusText = document.getElementById('status');
                                const restartBtn = document.getElementById('restart-btn');
                                const startBtn = document.getElementById('start-btn');
                                const gameArea = document.getElementById('game-area');
                                const startScreen = document.getElementById('start-screen');
                                const turnDisplay = document.getElementById('turn-display');
                                const boardDiv = document.getElementById('board');
                                const celebrateBox = document.getElementById('celebrate');
                                const celebrateText = document.getElementById('celebrate-text');

                                let board, currentPlayer, gameActive, player1Name, player2Name, vsAI;

                                const winConditions = [
                                [0,1,2],[3,4,5],[6,7,8],
                                [0,3,6],[1,4,7],[2,5,8],
                                [0,4,8],[2,4,6]
                                ];

                                function createBoard() {
                                boardDiv.innerHTML = '';
                                for (let i = 0; i < 9; i++) {
                                    const cell = document.createElement('div');
                                    cell.classList.add('cell');
                                    cell.dataset.index = i;
                                    boardDiv.appendChild(cell);
                                    cells[i] = cell;
                                    cell.addEventListener('click', handleClick);
                                }
                                }

                                startBtn.addEventListener('click', () => {
                                const p1 = document.getElementById('player1').value.trim();
                                const p2 = document.getElementById('player2').value.trim();
                                if (!p1 || !p2) return alert('Please enter both player names!');
                                player1Name = p1;
                                player2Name = p2.toLowerCase() === 'ai' ? 'Computer' : p2;
                                vsAI = p2.toLowerCase() === 'ai';
                                startScreen.style.display = 'none';
                                gameArea.style.display = 'flex';
                                startGame();
                                });

                                function startGame() {
                                board = Array(9).fill('');
                                currentPlayer = 'X';
                                gameActive = true;
                                createBoard();
                                statusText.textContent = '';
                                statusText.className = '';
                                updateTurnText();
                                celebrateBox.style.display = 'none';
                                document.getElementById('confetti-wrapper').innerHTML = '';
                                }

                                function updateTurnText() {
                                const name = currentPlayer === 'X' ? player1Name : player2Name;
                                turnDisplay.textContent = `${name}'s Turn (${currentPlayer})`;
                                }

                                function handleClick(e) {
                                const index = e.target.dataset.index;
                                if (board[index] || !gameActive) return;
                                makeMove(index, currentPlayer);
                                checkResult();
                                if (gameActive && vsAI && currentPlayer === 'O') setTimeout(computerMove, 500);
                                }

                                function makeMove(index, player) {
                                board[index] = player;
                                cells[index].textContent = player;
                                document.getElementById(player === 'X' ? 'sound-x' : 'sound-o').play();
                                currentPlayer = player === 'X' ? 'O' : 'X';
                                updateTurnText();
                                }

                                function checkResult() {
                                for (let condition of winConditions) {
                                    const [a,b,c] = condition;
                                    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                                    gameActive = false;
                                    highlightWinner(board[a]);
                                    return;
                                    }
                                }
                                if (!board.includes('')) {
                                    gameActive = false;
                                    statusText.textContent = "It's a Draw!";
                                    statusText.className = 'draw';
                                }
                                }

                                function highlightWinner(player) {
                                const winnerName = player === 'X' ? player1Name : player2Name;
                                statusText.innerHTML = `🎉 <span class='winner'>${winnerName}</span> Wins!`;
                                document.getElementById('sound-win').play();
                                celebrate(winnerName);
                                }

                                function celebrate(name) {
                                celebrateBox.style.display = 'flex';
                                celebrateText.innerText = `🎉 Congratulations, ${name}!`;
                                for (let i = 0; i < 100; i++) {
                                    const confetti = document.createElement('div');
                                    confetti.className = 'confetti';
                                    confetti.style.top = Math.random() * window.innerHeight + 'px';
                                    confetti.style.left = Math.random() * window.innerWidth + 'px';
                                    const colors = ['#0CD977', '#FF1C1C', '#FF93DE', '#5767ED', '#FFC61C'];
                                    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                                    confetti.style.transform = `skew(15deg) rotate(${Math.random() * 360}deg)`;
                                    confetti.style.animationDelay = Math.random() * 2 + 's';
                                    document.getElementById("confetti-wrapper").appendChild(confetti);
                                }
                                }

                                function closeCelebrate() {
                                celebrateBox.style.display = 'none';
                                }

                                function computerMove() {
                                if (!gameActive) return;
                                const empty = board.map((v, i) => v === '' ? i : null).filter(i => i !== null);
                                const random = empty[Math.floor(Math.random() * empty.length)];
                                makeMove(random, 'O');
                                checkResult();
                                }

                                restartBtn.addEventListener('click', startGame);
                   