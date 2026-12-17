export type Rules = { title: string; goal: string; sections: { h: string; items: string[] }[] };

export const RULES: Record<string, Rules> = {
  pumpkin: {
    title: 'Bumper Crop',
    goal: 'Grow a Pumpkin, then keep going! Slide matching crops together to make the next crop up, from a tiny seed all the way to the Pumpkin and the giant, golden and mythic pumpkins beyond.',
    sections: [
      { h: 'Playing', items: [
        'Swipe in any direction (or use the arrow keys). Every crop slides as far as it can that way.',
        'When two of the same crop bump, they grow into the next one: seed, sprout, radish, carrot, potato, corn, tomato, eggplant, cabbage, melon, PUMPKIN. Reaching the Pumpkin is the win, but the garden does not stop there: it keeps growing into Giant, Ribbon, Golden, Crystal, Moon, Sun, Rainbow, Starlit, Legend and finally Mythic pumpkins.',
        'After every swipe a new small crop pops up. They are mostly seeds, but as your garden grows the new ones grow a little too. If the garden fills up and nothing can match, the game ends.',
      ] },
      { h: 'Garden size and rocks', items: [
        'Pick a garden size at the top. A bigger garden means more room, so it is EASIER: 4x4 is the classic challenge (tight and tricky), 5x5 is roomy (a friendlier climb) and 6x6 is relaxed (lots of room to grow the big crops).',
        'NO ROCKS is a clear garden with nothing in the way. ROCKS adds stones. Your best score is saved separately for each mode, and you can switch any time (it starts a fresh garden).',
      ] },
      { h: 'Stones (ROCKS mode)', items: [
        'Stones never move and crops cannot pass them. Make a match right next to a stone to crack it. A second match next to it breaks it. Every so often a new stone appears, but there are never more than two in the garden at once.',
      ] },
      { h: 'Farm tools', items: [
        'Every few matches you earn a tool, up to 4 of each: HOE, WATER and SWAP.',
        'Hoe: tap any crop or stone to pull it up. Water: tap a crop to grow it one step. Swap: tap two crops to trade places.',
        'Tap a tool, then tap the garden. Tap the tool again to cancel. Stuck? A tool can often get you moving again.',
      ] },
      { h: 'Playing with others', items: [
        'Pick SOLO, 2 PLAYERS or VS CPU at the top. In the two-player and computer modes everybody gets the same garden and the same new crops for each swipe, and a game lasts 150 swipes. The highest score wins.',
        '2 PLAYERS: one person plays a whole game, then passes the device and the second person plays the same garden. VS CPU: the computer plays alongside you, one swipe for each of yours. Pick EASY, MEDIUM or HARD.',
      ] },
      { h: 'Scoring', items: [
        'Every match scores points equal to the new crop, so bigger crops are worth much more. Reaching the Pumpkin is a win, and you can keep growing for a much higher score.',
      ] },
    ],
  },
  farmfit: {
    title: 'Farm Fit',
    goal: 'Fit blocks onto the 10 by 10 field and clear rows and columns to score. The game ends when none of your blocks fit anywhere.',
    sections: [
      { h: 'Playing', items: [
        'You always have three blocks waiting at the bottom. Drag one onto the field and let go. Blocks never turn, so look at the shape and plan ahead.',
        'Fill a whole row or a whole column and it clears away. A row and a column can clear at the same time.',
        'When you have used all three blocks, three new ones arrive.',
      ] },
      { h: 'Playing with others', items: [
        'Pick SOLO, 2 PLAYERS or VS CPU at the top. In the two-player and computer modes everybody gets exactly the same blocks in the same order, and a game lasts 10 hands (30 blocks). The highest score wins.',
        '2 PLAYERS: one person plays a whole game, then passes the device and the second person plays the same blocks. VS CPU: the computer plays the same blocks alongside you, one block for each of yours. Pick EASY, MEDIUM or HARD.',
      ] },
      { h: 'Scoring', items: [
        'Every square you place is worth 1 point.',
        'Clearing lines scores a bonus, and clearing several at once is worth much more: 1 line = 10, 2 lines = 30, 3 lines = 60, 4 lines = 100, and it keeps growing.',
        'The game ends when none of the three blocks fit. Try to beat your best score!',
      ] },
    ],
  },
  palace: {
    title: 'Palace',
    goal: 'Be the first to get rid of all your cards. When three or more play, the rest keep going until only one is left - that player loses.',
    sections: [
      { h: 'Set up', items: [
        'Everyone gets 2 cards face down, 2 cards face up on top of them, and 3 in hand. The rest is the draw pile.',
        'Before the game starts you may swap your face-up cards with cards in your hand. Tap a face-up card, then a hand card. Put your best cards face up, then tap READY.',
        'A random player goes first. With more than one person on a device, a PASS TO screen hides your cards between turns.',
      ] },
      { h: 'On your turn', items: [
        'Play a card that is the same or higher than the top of the pile. Just tap the card and it plays. If you hold more than one of that number, you choose to play them all or just one.',
        'After you play, you draw back up to 3 cards in hand while the draw pile lasts. If you already hold 3 or more, you do not draw.',
        'Can\'t play, or don\'t want to? PICK UP the whole pile into your hand.',
        'Once the draw pile and your hand are gone, play your face-up cards. When those are gone too, play your face-down cards blind - tap one. If it can\'t be played you pick it up along with the pile.',
      ] },
      { h: 'Special cards', items: [
        '2 is wild: play it on anything. Whatever comes next can be anything.',
        '3 is wild and reverses the order of play. With two players left, reversing means you go again.',
        '8 is a window: play it on anything, but the next player must play the same or higher than the card UNDER the 8 - or a wild.',
        '10 burns the whole pile away and you take another turn.',
        'Four of a kind on top of the pile gives you another turn too (it does not burn).',
      ] },
    ],
  },
  pugpatch: {
    title: 'Pug Patch',
    goal: 'Find where every pug is hiding: one pug in every row, every column and every color. Pugs never touch, not even corners.',
    sections: [
      { h: 'The rules', items: [
        'Exactly one pug in each row, each column and each color area.',
        'No two pugs may touch - not side by side, and not diagonally.',
        'Every puzzle has exactly one answer, so you can always work it out by thinking. No guessing needed!',
        'Some puzzles start with a pug already placed (it stays put). Pugs sit a little smaller on their tile so the color around them still shows which color area they cover. A color with just one tile must hold a pug.',
      ] },
      { h: 'Playing', items: [
        'Tap a tile once to mark it with an X (no pug here). Tap an X again, slowly, to take it back off. To place a pug, double-tap quickly. A pug in the right spot locks and cannot be taken back. (In RELAXED, a wrong pug can still be tapped off.)',
        'Drag your finger along a row or column to X lots of tiles at once. Start the drag on an X to clear them instead. A drag never moves a pug.',
        'You have 3 treats. Placing a pug in the wrong spot costs a treat and leaves a red X on that tile for the rest of the puzzle (it never comes off, so you know that spot is wrong); lose all three and you can try again. RELAXED is a 5x5 board with no treats to lose: a wrong pug just shows up red until you fix it.',
        'HINT places one correct pug for you (2 per puzzle). CLEAR X wipes your X marks.',
        'Pick EASY (5x5, 5 pugs), MEDIUM (7x7, 7 pugs) or HARD (9x9, 9 pugs). It stays on what you pick until you change it, and every puzzle is a fresh random one.',
      ] },
      { h: '2 players (teamwork!)', items: [
        'Two players work together on one board and share the treats. You win or lose as a team.',
        'Take turns. On your turn either place a pug (a guess - placing one ends your turn) or tap PASS if you are stuck. X marks are free and never end your turn.',
        'A wrong guess costs a shared treat and passes the turn. If both players pass in a row, the game places one pug for you.',
        'Tap the name chip to change player names.',
      ] },
    ],
  },
  chess: {
    title: 'Chess',
    goal: 'Trap the other player\'s king so it cannot escape capture (checkmate).',
    sections: [
      { h: 'How to play', items: [
        'White moves first, then you take turns. Tap one of your pieces, then tap a glowing square to move it.',
        'Green dots show where the piece can go. A green ring means you can capture there.',
        'Playing the CPU? You are White. Pick Easy, Medium, or Hard.',
        'UNDO takes back your last move. FLIP spins the board.',
      ] },
      { h: 'How the pieces move', items: [
        'Pawn: forward 1 (2 on its first move). It captures one step diagonally forward.',
        'Rook: any distance in a straight line. Bishop: any distance diagonally.',
        'Queen: any distance in any direction. King: 1 square in any direction.',
        'Knight: an "L" - two squares one way, then one sideways. It jumps over other pieces.',
      ] },
      { h: 'Special rules', items: [
        'Check: your king is attacked. You must get out of it right away.',
        'Checkmate: your king is attacked and cannot escape - you lose.',
        'Castling: move the king two squares toward a rook, and that rook hops over it. Neither may have moved, and the squares between must be clear and not attacked.',
        'En passant: a pawn that just moved two squares can be captured as if it had moved one.',
        'Promotion: a pawn reaching the far end becomes a queen automatically.',
        'Draws: stalemate (no legal move but not in check), repeating the same position three times, or not enough pieces left to checkmate.',
      ] },
    ],
  },
  checkers: {
    title: 'Checkers',
    goal: 'Capture all of your opponent\'s pieces, or leave them with no legal move.',
    sections: [
      { h: 'How to play', items: [
        'P1 (red, bottom) moves first. Tap a piece that is bobbing, then tap a green dot to move there.',
        'Pieces move one square diagonally forward onto empty dark squares.',
      ] },
      { h: 'Capturing', items: [
        'Jump over an adjacent enemy piece into the empty square right behind it. The jumped piece is removed.',
        'Jumps are forced: if you can capture, you must.',
        'Keep jumping in the same turn if another jump is available.',
      ] },
      { h: 'Kings', items: [
        'Reach the far row and your piece becomes a king (shown with a gold crown).',
        'Kings move and jump both forward and backward, one square at a time.',
        'Becoming a king ends your turn.',
      ] },
    ],
  },
  dropfour: {
    title: 'Drop Four',
    goal: 'Be the first to line up four of your discs - across, up and down, or diagonally.',
    sections: [
      { h: 'How to play', items: [
        'Take turns tapping a column. Your disc drops to the lowest open spot.',
        'P1 (red) goes first. Winning discs flash when four connect.',
        'If the board fills with no four-in-a-row, it is a draw.',
      ] },
      { h: 'Tips', items: [
        'The middle column is the most powerful - it is part of the most possible lines.',
        'Watch for a row of three with open space on either end: that is two ways to win at once.',
        'Block your opponent\'s three before making your own.',
      ] },
    ],
  },
  diceharvest: {
    title: 'Dice Harvest',
    goal: 'Score the most points over 13 rounds by making the best dice combinations.',
    sections: [
      { h: 'Your turn', items: [
        'Tap ROLL to throw all 5 dice. You get up to 3 rolls per turn.',
        'After a roll, tap dice to HOLD them (they lift up). Held dice stay put when you roll again.',
        'When you are happy (or out of rolls), tap a glowing box on your scorecard. Each box can only be filled once - you must fill one every turn, even for 0.',
      ] },
      { h: 'Upper section', items: [
        'Ones through Sixes: add up only the dice that show that number.',
        'Score 63 or more in the upper section (for example three of each number) and get a 35-point bonus.',
      ] },
      { h: 'Lower section', items: [
        '3 of a Kind / 4 of a Kind: at least that many matching dice. Score the total of all 5 dice.',
        'Full House: three of one number + two of another = 25.',
        'Small Straight (4 in a row) = 30. Large Straight (5 in a row) = 40.',
        'Five Alike (all 5 the same) = 50. Chance: any roll, add up all the dice.',
        'Extra Five Alikes: +100 bonus each if you already scored 50 in the Five Alike box. They also count as a wild card for other boxes.',
      ] },
    ],
  },
  fairway: {
    title: 'Fairway',
    goal: 'Have the LOWEST total score after 9 holes (rounds). Like golf - low is good!',
    sections: [
      { h: 'Setup', items: [
        'Each player has 8 cards in a 2 x 4 grid, all face down. Flip any 2 of yours to start.',
        'The piles in the middle: the DECK (face down) and the DISCARD pile (top card face up).',
      ] },
      { h: 'On your turn', items: [
        'STEP 1 - Get a card: tap the DECK to draw a new card, OR tap the DISCARD pile to take the face-up card.',
                'Drew from the deck? Tap any card in your grid (face up or face down) to put it there. Do not want it? Tap DISCARD IT & FLIP, then tap one of your face-down cards to flip it. Changed your mind? Tap CANCEL DISCARD.',
        'STEP 2 (took the discard): you must use it - tap any card in your grid to swap it in. Tapped it by mistake? Tap the DISCARD pile again to put it back.',
        'Only ONE face-down card left? A SKIP button appears: draw, then skip to discard it and leave your last card face down. Flipping that last card ends your round, so waiting for a better moment can pay off.',
      ] },
      { h: 'Scoring', items: [
        'Each card is worth its number. The flag card is -5 (great!). A 0 card is worth 0.',
        'Matching pair: two cards with the same number in the same column both score 0 - even high ones!',
        'Exception: two flag cards (-5) in a column do NOT cancel - they keep their points, so the pair scores -10!',
        'Four of a kind: two columns matching with the SAME number earns a -10 bonus (three columns -15, four columns -20).',
        'A hole ends when someone has all 8 cards face up. The other player gets one last turn, then every card is revealed and scored.',
        'After 9 holes, the lowest total wins.',
      ] },
      { h: 'Tips', items: [
        'Take low cards (0-3) and flags from the discard pile. Swap away high cards (9-12) fast.',
        'Matching a column zeroes it out - but do not keep a 12 just hoping for a match.',
      ] },
    ],
  },
  acorn: {
    title: 'Acorn Pop',
    goal: 'Be the first to get all 4 of your acorns round the board and into your home row.',
    sections: [
      { h: 'How to play', items: [
        'Pick 2, 3 or 4 players at the top. Tap a player chip to switch it between HUMAN and CPU.',
        'On your turn, tap the cup to ROLL the dice. Then tap one of your glowing acorns to move it that many squares, clockwise.',
        'You need a 6 to bring an acorn out of the pen onto your start square. A 6 also lets you roll again!',
        'No acorns out yet? You get 3 tries to roll a 6.',
      ] },
      { h: 'Bumping and blocking', items: [
        'Land on another player\'s acorn and it goes back to its pen - they need another 6 to get out again.',
        'You cannot land on your own acorn. If that is the only way to move, that acorn cannot move.',
        'If you can move, you must. If nothing can move, your turn passes.',
      ] },
      { h: 'Going home', items: [
        'After a full lap, an acorn turns into your home row. Count exactly: it has to land on an empty home square, so you cannot overshoot.',
        'Acorns in the home row are safe. Get all four in to win!',
      ] },
    ],
  },
  slide: {
    title: 'Slide & Swap',
    goal: 'Be the first to get all 4 of your pawns round the board and exactly onto your HOME.',
    sections: [
      { h: 'How to play', items: [
        'Pick 2, 3 or 4 players at the top. Tap a player chip to switch it between HUMAN and CPU.',
        'On your turn, tap the DECK to draw a card, then tap a glowing pawn to move it. Some cards give you a choice - tap the pawn, then tap where you want to go.',
        'Pawns run clockwise round the edge, then turn into their own coloured safe squares and finish exactly on HOME.',
        'Landing on another player\'s pawn bumps it back to START. You cannot land on your own pawn.',
      ] },
      { h: 'The cards', items: [
        '1 or 2: bring a pawn out of START onto the board, or move 1 or 2. A 2 lets you draw again!',
        '3, 5, 8, 12: move forward that many. 4: move BACKWARD 4. 10: forward 10, or back 1.',
        '7: move one pawn 7, or split it between two pawns (tap a smaller number, then move another pawn the rest).',
        '11: forward 11, or SWAP places with an opponent\'s pawn. No move possible? Your turn is skipped.',
        'SHOO!: take a pawn from START and bump any opponent\'s pawn off the board - your pawn takes its place.',
      ] },
      { h: 'Slides', items: [
        'Land exactly on the arrow of a slide that is NOT your colour and you whoosh along it to the dot at the end.',
        'Everyone on the slide gets bumped back to START - even your own pawns!',
        'Safe squares and HOME cannot be bumped. Pawns on the safe squares just need the exact count to get HOME.',
      ] },
    ],
  },
  backgammon: {
    title: 'Backgammon',
    goal: 'Move all 15 of your checkers home, then bear them all off the board before your opponent.',
    sections: [
      { h: 'Direction', items: [
        'P1 (red) moves counter-clockwise: top-right, across the top, down the left, along the bottom to the bottom-right home.',
        'P2 (cream) goes the opposite way and its home is the top-right. The 6 points in your home are the last 6 before your tray.',
      ] },
      { h: 'Your turn', items: [
        'Tap ROLL. Each die is a separate move: move one checker that many points. Doubles give you four moves.',
        'Tap a glowing checker, then tap a green dot to move it. Used dice fade out.',
        'You may land on an empty point, a point with your own checkers, or a point with just ONE enemy checker.',
        'A point with 2 or more enemy checkers is blocked.',
      ] },
      { h: 'Hitting and the bar', items: [
        'Landing on a lone enemy checker HITS it. It goes to the bar (middle strip).',
        'If you have a checker on the bar you must bring it back in before doing anything else. It enters in your opponent\'s home, matching a die number.',
        'You must use as many dice as you can. If only one die can be played, you must play the larger one.',
        'No legal move? The turn passes automatically.',
      ] },
      { h: 'Bearing off', items: [
        'Once ALL 15 of your checkers are in your home board, you can remove them: tap a checker then your tray.',
        'A die that matches a point number removes a checker from that point. A bigger die can remove from your furthest point if nothing is further back.',
        'First to bear off all 15 wins. (This version has no doubling cube or gammon bonuses.)',
      ] },
    ],
  },
  dominoes: {
    title: 'Dominoes',
    goal: 'Get rid of all your tiles first, or have the fewest pips left when the game blocks. First to 100 points wins.',
    sections: [
      { h: 'Setup', items: [
        'A double-six set has 28 tiles. Each player gets 7. The rest wait in the draw pile.',
        'Playing two players on one screen? Your tiles hide behind a "pass the device" screen between turns.',
      ] },
      { h: 'Your turn', items: [
        'Play a tile whose number matches one end of the line. Glowing tiles are playable; dim ones are not.',
        'If a tile fits both ends, tap it and choose LEFT or RIGHT.',
        'No match? Tap DRAW until you get one. If the draw pile is empty, tap PASS.',
      ] },
      { h: 'Scoring', items: [
        'Empty your hand first and you win the round: you score all the pips (dots) left in your opponent\'s hand.',
        'If both players are stuck, the player with fewer pips wins the round and scores the difference.',
        'Rounds repeat until someone reaches 100 points.',
      ] },
    ],
  },
  mancala: {
    title: 'Mancala',
    goal: 'Collect more stones in your store than your opponent by the time one side runs out.',
    sections: [
      { h: 'Setup', items: [
        'The board has 6 pits on each side, each starting with 4 stones. The big pit at the end is a store.',
        'Your pits are the bottom row (P1) or the top row (P2/CPU). Your store is on YOUR right: the right end for P1, the left end for P2.',
      ] },
      { h: 'Your turn', items: [
        'Tap one of your pits that has stones. All its stones are picked up and dropped one at a time into the next pits, counter-clockwise (bottom row left to right, then along the top right to left).',
        'Drop one in your own store as you pass it - but skip your opponent\'s store.',
        'Your last stone decides what happens next:',
        'EXTRA TURN: it lands in your own store - go again!',
        'CAPTURE: it lands in an empty pit on YOUR side and the pit directly opposite has stones - you take them all, plus your last stone, into your store.',
        'Otherwise your turn ends.',
      ] },
      { h: 'Ending the game', items: [
        'The game ends when all six pits on one side are empty. The other player puts all their remaining stones into their own store.',
        'Whoever has more stones in their store wins. Equal stones is a draw.',
      ] },
      { h: 'Tips', items: [
        'Count your pits: a pit with exactly the right number of stones to reach your store gives a free extra turn.',
        'Keep stones in the pits near your store for later extra turns, and watch for empty pits you can capture with.',
      ] },
    ],
  },
  pondpatrol: {
    title: 'Pond Patrol',
    goal: 'Find and sink all 5 of your opponent\'s hidden boats before they sink yours.',
    sections: [
      { h: 'Placing your boats', items: [
        'Each player secretly places 5 boats on their own 10 x 10 pond: lengths 5, 4, 3, 3 and 2.',
        'Tap a boat in the list, then tap the pond to put it there. ROTATE turns it. Tap a placed boat to select it, then tap a new spot to move it, ROTATE to spin it, or REMOVE BOAT to take just that one off. CLEAR ALL empties the pond. SHUFFLE places them all at random.',
        'Boats cannot overlap or hang off the edge, and they can\'t move once the battle starts.',
        'Playing a friend on one device? A "pass the device" screen hides your pond - only look at the screen when it is your turn.',
      ] },
      { h: 'Taking a shot', items: [
        'On your turn you see the enemy pond (blue, with a number and letter grid). Tap a square to aim - a crosshair appears. Tap FIRE! (or tap the same square again) to shoot.',
        'BOOM = you hit a boat. SPLASH = a miss, shown as a ripple.',
        'When every square of a boat has been hit, it sinks and its smiling boat is revealed. You are told which boat it was.',
        'Your own pond (YOUR BOATS) shows where the enemy has shot at you.',
      ] },
      { h: 'Winning', items: [
        'Turns alternate after every shot, hit or miss.',
        'The first player to sink all 5 enemy boats wins.',
      ] },
      { h: 'Tips', items: [
        'Shoot a checkerboard pattern (every other square) to find boats fast - even the smallest boat is 2 long.',
        'After a hit, shoot the squares next to it to find which way the boat points.',
        'Playing the CPU? Easy shoots at random, Hard works out the most likely spots.',
      ] },
    ],
  },
};
