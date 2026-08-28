import { Directive, directive } from 'lit/directive.js';
import { v4 as uuid } from 'uuid';

class StableIdDirective extends Directive {
  generatedId = `scrollable-${uuid()}`;

  render(id) {
    return id || this.generatedId;
  }
}

export const stableId = directive(StableIdDirective);
