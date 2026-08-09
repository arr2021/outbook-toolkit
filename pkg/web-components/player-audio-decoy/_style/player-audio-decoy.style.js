/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: none;
}

:host([debug]) {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 2rem;
  padding: 0.25rem 0.5rem;
  border-radius: 0.5rem;
  font-size: 0.75rem;
  line-height: 0.875rem;
  color: inherit;
  background: transparent;
}`;
