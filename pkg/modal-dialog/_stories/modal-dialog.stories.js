import { html } from 'lit';
import { virtual } from 'haunted';
import { v4 as uuid } from 'uuid';
import { isEventClick, isKeyEnterOrKeySpace } from 'a11y-key-conjurer';
import { ModalDialog } from '../modal-dialog.js';
import {
  contentLong,
  contentShort
} from '../../../src/stories/js/story-content.js';

function handleModal({
  view = null,
  tabs = [],
  title,
  hasScroll = true,
  portalWrapperId = null,
  params: _params = {}
}) {
  return ev => {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      const targetId = ev.currentTarget.getAttribute('id');
      ModalDialog({
        title,
        hasScroll,
        tabs,
        view: view
          ? params => {
              return view({ ...params, ..._params });
            }
          : null,
        origin: targetId,
        portalWrapperId
      });
    }
  };
}

export default {
  title: 'WebComponents/ModalDialog',
  tags: ['autodocs'],
  decorators: [
    (Story, { parameters, args }) => {
      const { accent, isDark } = parameters;
      const baseId = `story-${uuid()}`;
      args.portalWrapperId = baseId;
      return html` <div
        class="${isDark ? 'is-dark' : 'is-light'} accent-${accent}"
        style="padding: 32px; height: 500px"
      >
        <div class="storybook-decorator__inner">
          <div
            class="link"
            tabindex="0"
            role="button"
            @click="${Story(args)}"
            @keydown="${Story(args)}"
            id="link-${baseId}"
            style="font-size: 1.6rem;"
          >
            Open dialog
          </div>
        </div>
        <div id="${baseId}"></div>
      </div>`;
    }
  ],
  render: args => handleModal(args),
  args: {
    title: String,
    view: Function,
    portalWrapperId: String
  }
};

const defaultProps = {
  title: 'Dialog Story',
  view: virtual(() => {
    return Array.from(Array(2)).map(() => contentLong);
  })
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const Default = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const ShortContent = {
  args: {
    ...defaultProps,
    view: virtual(() => {
      return contentShort;
    })
  },
  parameters: {
    ...defaultParams
  }
};

export const Dark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const Accent = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};
