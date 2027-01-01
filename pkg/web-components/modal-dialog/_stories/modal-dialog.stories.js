import { html } from 'lit';
import { virtual } from 'haunted';
import { v4 as uuid } from 'uuid';
import { isEventClick, isKeyEnterOrKeySpace } from '@outbook/a11y';
import { FormInputText } from '@outbook/webcomponents-form-input-text';
import { ModalDialog } from '../modal-dialog.js';
import {
  contentLong,
  contentShort
} from '../../../../src/stories/js/story-content.js';

function handleModal({
  view = null,
  tabs = [],
  title,
  hasScroll = true,
  portalWrapperId = null,
  params: _params = {},
  type,
  actions = []
}) {
  return ev => {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      const targetId = ev.currentTarget.getAttribute('id');
      ModalDialog({
        title,
        type,
        hasScroll,
        tabs,
        view: view
          ? params => {
              return view({ ...params, ..._params });
            }
          : null,
        origin: targetId,
        portalWrapperId,
        actions
      });
    }
  };
}

export default {
  component: 'outbook-modal-dialog',
  title: 'Components/ModalDialog',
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
    type: String,
    view: Function,
    actions: Object,
    portalWrapperId: String
  }
};

const defaultProps = {
  title: 'Dialog Story',
  type: 'content',
  view: virtual(() => {
    return Array.from(Array(2)).map(() => contentLong);
  }),
  actions: []
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

const buttonEventFn = ({ detail }) => {
  alert(`button interaction -> ${detail.originalEvent.type}!`);
};

const defaultActions = [
  {
    text: 'Save',
    type: 'positive',
    eventFn: buttonEventFn
  },
  {
    text: 'Delete',
    type: 'negative',
    eventFn: buttonEventFn
  },
  {
    text: 'Cancel',
    type: 'neutral',
    handler: 'close'
  }
];

export const Default = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const Actions = {
  args: {
    ...defaultProps,
    actions: defaultActions
  },
  parameters: {
    ...defaultParams
  }
};

export const Message = {
  args: {
    ...defaultProps,
    type: 'message',
    view: virtual(() => {
      return contentShort;
    })
  },
  parameters: {
    ...defaultParams
  }
};

export const MessageActions = {
  args: {
    ...defaultProps,
    type: 'message',
    view: virtual(() => {
      return contentShort;
    }),
    actions: defaultActions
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

export const LongTitle = {
  args: {
    ...defaultProps,
    title:
      'This is a very long title that should get truncated with an ellipsis if it exceeds the available space in the modal dialog header'
  },
  parameters: {
    ...defaultParams
  }
};

export const ShortContentActions = {
  args: {
    ...defaultProps,
    view: virtual(() => {
      return contentShort;
    }),
    actions: defaultActions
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

export const DarkActions = {
  args: {
    ...defaultProps,
    actions: defaultActions
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const MessageDark = {
  args: {
    ...defaultProps,
    type: 'message',
    view: virtual(() => {
      return contentShort;
    })
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const MessageDarkActions = {
  args: {
    ...defaultProps,
    type: 'message',
    view: virtual(() => {
      return contentShort;
    }),
    actions: defaultActions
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

export const AccentActions = {
  args: {
    ...defaultProps,
    actions: defaultActions
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};

const validatedToActionsState = ev => {
  ev.target.dispatchEvent(
    new CustomEvent('dialog-actions-state', {
      bubbles: true,
      composed: true,
      detail: { actions: { save: !ev.detail.isValid } }
    })
  );
};

export const FormActionsControl = {
  args: {
    ...defaultProps,
    view: virtual(() =>
      FormInputText({
        inputName: 'name',
        label: 'Name (required)',
        isRequired: true,
        validateFn: validatedToActionsState
      })
    ),
    actions: [
      {
        id: 'save',
        text: 'Save',
        type: 'positive',
        isDisabled: true,
        eventFn: buttonEventFn
      },
      {
        id: 'cancel',
        text: 'Cancel',
        type: 'neutral',
        handler: 'close'
      }
    ]
  },
  parameters: {
    ...defaultParams
  }
};
