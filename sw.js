:root {
  color-scheme: dark;
  --bg: #090a16;
  --panel: #17182a;
  --panel-2: #20223a;
  --line: #35385c;
  --text: #f7f5df;
  --muted: #aeb3d5;
  --gold: #ffd84a;
  --cyan: #2ee7ff;
  --pink: #ff5fa2;
  --green: #65ef9a;
  --red: #ff665f;
  --shadow: 0 22px 70px rgba(0, 0, 0, .45);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  color: var(--text);
  background:
    linear-gradient(90deg, rgba(46, 231, 255, .09) 1px, transparent 1px),
    linear-gradient(rgba(255, 216, 74, .055) 1px, transparent 1px),
    radial-gradient(circle at 20% 15%, rgba(255, 216, 74, .15), transparent 28%),
    #090a16;
  background-size: 46px 46px, 46px 46px, auto, auto;
}

button,
input {
  font: inherit;
}

button {
  cursor: pointer;
}

.app-shell {
  min-height: 100vh;
}

.screen {
  display: none;
  min-height: 100vh;
  padding: 28px;
  overflow: auto;
}

.screen-active {
  display: block;
}

.start-layout {
  display: grid;
  grid-template-columns: minmax(300px, .9fr) minmax(360px, 1.1fr);
  gap: 28px;
  align-items: stretch;
  max-width: 1180px;
  margin: 0 auto;
  min-height: calc(100vh - 56px);
}

.title-block,
.settings-panel {
  background: rgba(23, 24, 42, .92);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
}

.title-block {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 560px;
  padding: 48px;
  overflow: hidden;
}

.mini-maze {
  position: absolute;
  inset: 22px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: 12px;
  opacity: .24;
  pointer-events: none;
}

.mini-maze span {
  border: 2px solid var(--cyan);
  animation: pulseWall 2.8s ease-in-out infinite;
}

.mini-maze span:nth-child(even) {
  border-color: var(--pink);
  animation-delay: .4s;
}

.eyebrow {
  margin: 0 0 8px;
  color: var(--cyan);
  font-size: .78rem;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

h1,
h2 {
  margin: 0;
  letter-spacing: 0;
}

h1 {
  position: relative;
  font-size: clamp(3.2rem, 8vw, 6.6rem);
  line-height: .9;
  color: var(--gold);
  text-shadow: 0 6px 0 #7b5200, 0 0 28px rgba(255, 216, 74, .2);
}

h2 {
  font-size: 1.65rem;
}

.lead {
  position: relative;
  max-width: 440px;
  margin: 18px 0 28px;
  color: var(--muted);
  font-size: 1.15rem;
  line-height: 1.55;
}

.mode-row,
.difficulty-row {
  display: flex;
  gap: 10px;
  margin-bottom: 14px;
}

.mode-row label,
.difficulty-row label {
  flex: 1;
}

.mode-row input,
.difficulty-row input {
  position: absolute;
  opacity: 0;
}

.mode-row span,
.difficulty-row span {
  display: grid;
  place-items: center;
  min-height: 46px;
  border: 1px solid var(--line);
  background: var(--panel-2);
  color: var(--muted);
  font-weight: 800;
}

.difficulty-row span {
  min-height: 56px;
  line-height: 1.1;
}

.difficulty-row small {
  color: inherit;
  font-size: .72rem;
}

.mode-row input:checked + span,
.difficulty-row input:checked + span {
  color: #17120a;
  border-color: var(--gold);
  background: var(--gold);
}

.primary-button,
.secondary-button,
.ghost-button,
.icon-button {
  min-height: 44px;
  border: 0;
  border-radius: 6px;
  font-weight: 900;
}

.primary-button {
  width: min(100%, 280px);
  color: #17120a;
  background: var(--gold);
  box-shadow: 0 12px 0 #7b5200;
  transition: transform .14s ease, box-shadow .14s ease;
}

.primary-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 0 #7b5200;
}

.settings-panel {
  padding: 28px;
  overflow: hidden;
}

.panel-heading,
.game-hud,
.game-footer,
.form-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.file-actions {
  display: flex;
  gap: 8px;
}

.icon-button {
  display: inline-grid;
  place-items: center;
  min-width: 44px;
  padding: 0 12px;
  color: var(--text);
  border: 1px solid var(--line);
  background: var(--panel-2);
}

.icon-button input {
  display: none;
}

.form-grid {
  display: grid;
  gap: 14px;
  margin-top: 24px;
}

label {
  color: var(--muted);
  font-size: .9rem;
  font-weight: 800;
}

input[type="text"],
input[type="url"],
input[type="file"] {
  width: 100%;
  min-height: 46px;
  margin-top: 8px;
  padding: 0 12px;
  color: var(--text);
  border: 1px solid var(--line);
  border-radius: 6px;
  background: #0f1020;
}

input[type="file"] {
  padding: 10px;
}

.secondary-button {
  color: #08130d;
  background: var(--green);
}

.ghost-button {
  color: var(--text);
  border: 1px solid var(--line);
  background: transparent;
}

.vocab-list {
  display: grid;
  gap: 10px;
  max-height: 320px;
  margin-top: 22px;
  overflow: auto;
  padding-right: 5px;
}

.vocab-item {
  display: grid;
  grid-template-columns: 58px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 10px;
  border: 1px solid var(--line);
  background: rgba(32, 34, 58, .78);
}

.vocab-item img {
  width: 58px;
  height: 58px;
  object-fit: cover;
  background: #0f1020;
}

.vocab-item strong {
  display: block;
  color: var(--text);
  font-size: 1.1rem;
}

.vocab-item button {
  width: 36px;
  min-width: 36px;
  min-height: 36px;
  color: white;
  border: 0;
  border-radius: 6px;
  background: var(--red);
}

.game-hud {
  width: min(1180px, 100%);
  margin: 0 auto;
  padding: 10px;
  border: 1px solid var(--line);
  background: rgba(23, 24, 42, .92);
  box-shadow: var(--shadow);
}

#backBtn {
  align-self: flex-start;
}

.player-boards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 10px;
  flex: 1;
  min-width: 0;
}

.player-board {
  display: flex;
  align-items: center;
  min-width: 0;
  gap: 10px;
  padding: 8px;
  border: 1px solid var(--line);
  background: #101124;
}

.player-board img {
  width: clamp(46px, 8vh, 70px);
  height: clamp(46px, 8vh, 70px);
  object-fit: cover;
  border: 2px solid var(--cyan);
  background: #0f1020;
}

.board-main {
  min-width: 0;
  flex: 1;
}

.board-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.board-score {
  color: var(--gold);
  font-size: .9rem;
  font-weight: 950;
  white-space: nowrap;
}

.letter-slots {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.slot {
  display: grid;
  place-items: center;
  width: clamp(24px, 4vh, 38px);
  height: clamp(28px, 5vh, 42px);
  border: 2px solid var(--line);
  border-bottom-color: var(--gold);
  color: var(--gold);
  background: #101124;
  font-size: clamp(1rem, 2.7vh, 1.35rem);
  font-weight: 950;
  animation: slotPop .18s ease;
}

.scoreboard {
  display: flex;
  gap: 10px;
}

.scoreboard div {
  min-width: 82px;
  padding: 10px;
  border: 1px solid var(--line);
  background: var(--panel-2);
  text-align: center;
}

.scoreboard span {
  display: block;
  color: var(--muted);
  font-size: .78rem;
  font-weight: 800;
}

.scoreboard strong {
  display: block;
  color: var(--gold);
  font-size: 1.35rem;
}

.arena-frame {
  position: relative;
  width: 100%;
  max-width: 100%;
  height: 100%;
  min-height: 0;
  margin: 0 auto;
  border: 2px solid var(--cyan);
  box-shadow: 0 0 28px rgba(46, 231, 255, .25), var(--shadow);
  background: #080916;
}

canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.round-banner {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: var(--gold);
  background: rgba(5, 6, 16, .72);
  font-size: clamp(2rem, 8vw, 5rem);
  font-weight: 950;
  text-align: center;
  text-shadow: 0 5px 0 #7b5200;
  pointer-events: none;
}

.hidden {
  display: none;
}

.game-footer {
  width: min(1180px, 100%);
  margin: 0 auto;
  color: var(--muted);
}

.game-body {
  display: grid;
  grid-template-columns: clamp(72px, 10vw, 118px) minmax(0, 1fr) clamp(72px, 10vw, 118px);
  align-items: stretch;
  gap: 10px;
  width: min(1380px, 100%);
  min-height: 0;
  margin: 0 auto;
}

.touch-controls {
  display: contents;
}

.touch-pad {
  grid-row: 1;
  display: grid;
  grid-template-rows: 1fr auto 1fr;
  align-items: center;
  justify-items: center;
  gap: 8px;
  padding: 8px;
  border: 1px solid var(--line);
  background: rgba(23, 24, 42, .92);
}

.touch-pad[data-player="0"] {
  grid-column: 1;
}

.touch-pad[data-player="1"] {
  grid-column: 3;
}

.touch-pad strong {
  color: var(--gold);
  font-size: .9rem;
  text-align: center;
}

.touch-pad button {
  width: 100%;
  height: min(22vh, 150px);
  border: 0;
  border-radius: 6px;
  color: #101124;
  background: var(--gold);
  font-size: clamp(1.3rem, 4vh, 2rem);
  font-weight: 950;
  touch-action: manipulation;
  user-select: none;
}

#gameScreen.screen-active {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 10px;
  height: 100dvh;
  min-height: 0;
  overflow: hidden;
}

#gameScreen .arena-frame {
  justify-self: center;
  align-self: stretch;
  grid-column: 2;
  grid-row: 1;
}

#gameScreen.multi-game .arena-frame {
  aspect-ratio: auto;
}

@keyframes pulseWall {
  0%, 100% {
    transform: scale(1);
    opacity: .7;
  }
  50% {
    transform: scale(.96);
    opacity: 1;
  }
}

@keyframes slotPop {
  from {
    transform: scale(.78);
  }
  to {
    transform: scale(1);
  }
}

@media (max-width: 820px) {
  .screen {
    padding: 16px;
  }

  .start-layout {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .title-block {
    min-height: 430px;
    padding: 32px;
  }

  .game-hud,
  .game-footer {
    align-items: stretch;
    flex-direction: column;
  }

  .scoreboard {
    width: 100%;
  }

  .scoreboard div {
    flex: 1;
  }

  .arena-frame {
    width: 100%;
  }

  .slot {
    width: 28px;
    height: 34px;
  }

  #gameScreen.screen-active {
    padding: 8px;
    gap: 8px;
  }

  .game-body {
    grid-template-columns: 64px minmax(0, 1fr) 64px;
    gap: 6px;
  }

  .touch-pad {
    padding: 5px;
  }

  .touch-pad strong {
    font-size: .72rem;
  }

  .controls-hint {
    display: none;
  }
}
