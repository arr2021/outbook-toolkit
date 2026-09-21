/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: none;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

:host([open]) {
  display: block;
}

.panel {
  width: 100%;
  height: 100%;
  overflow: auto;
  box-sizing: border-box;
  padding: 20px;
  background: #f5f5f5;
  border-bottom: 1px solid #ccc;
}

header {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: start;
  margin-bottom: 18px;
}

.current {
  min-width: 0;
}

.artist {
  margin-top: 4px;
  font-size: 14px;
}

ol {
  margin: 0;
  padding: 0;
  list-style: none;
}

li + li {
  margin-top: 4px;
}

button {
  min-height: 36px;
}`;
