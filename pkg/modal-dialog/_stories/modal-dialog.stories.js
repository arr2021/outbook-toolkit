import { html } from 'lit';
import { virtual } from 'haunted';
import { v4 as uuid } from 'uuid';
import { isEventClick, isKeyEnterOrKeySpace } from 'a11y-key-conjurer';
import { ModalDialog } from '../modal-dialog.js';

const contentLong = html`
  <div
    class="player__extended-data-item-content player__extended-data-item-content--comment"
  >
    <p class="mt-2">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Eu consequat ac felis
      donec et. Adipiscing at in tellus integer. Lorem ipsum dolor sit amet amet
      consectetur. Eget nunc scelerisque viverra mauris in. Sed libero enim sed
      faucibus turpis. Justo nec ultrices dui sapien eget mi proin. Nibh sed
      pulvinar proin gravida hendrerit. Nisl condimentum id venenatis a
      condimentum vitae sapien pellentesque. Dictum non consectetur a erat nam
      at lectus urna. Viverra tellus in hac habitasse platea dictumst
      vestibulum. Pellentesque habitant morbi tristique senectus et netus et. Id
      cursus metus aliquam eleifend mi. Augue mauris augue neque gravida in
      fermentum et sollicitudin ac. Venenatis urna cursus eget nunc scelerisque
      viverra mauris. Feugiat scelerisque varius morbi enim nunc faucibus a
      pellentesque sit.
    </p>
    <p class="mt-2">
      Enim praesent elementum facilisis leo. Nullam eget felis eget nunc
      lobortis mattis aliquam faucibus purus. Blandit volutpat maecenas volutpat
      blandit. Donec pretium vulputate sapien nec sagittis aliquam. Amet cursus
      sit amet dictum sit amet justo donec enim. Maecenas ultricies mi eget
      mauris pharetra et ultrices neque. Auctor eu augue ut lectus arcu
      bibendum. Porttitor massa id neque aliquam vestibulum morbi blandit. Est
      placerat in egestas erat imperdiet sed. Enim blandit volutpat maecenas
      volutpat blandit aliquam etiam erat. Tortor dignissim convallis aenean et
      tortor at. Vitae aliquet nec ullamcorper sit amet risus nullam. Nulla
      porttitor massa id neque aliquam vestibulum morbi blandit cursus. Faucibus
      purus in massa tempor nec feugiat.
    </p>
    <p class="mt-2">
      Cras tincidunt lobortis feugiat vivamus at. Integer eget aliquet nibh
      praesent tristique magna sit amet. Sed nisi lacus sed viverra tellus in
      hac habitasse. Euismod nisi porta lorem mollis aliquam ut porttitor.
      Tincidunt augue interdum velit euismod in pellentesque massa placerat. Dui
      ut ornare lectus sit amet est placerat. Quam viverra orci sagittis eu. Est
      sit amet facilisis magna etiam tempor orci eu lobortis. Enim tortor at
      auctor urna nunc id. Eu tincidunt tortor aliquam nulla. Sed felis eget
      velit aliquet sagittis id consectetur. Quis eleifend quam adipiscing
      vitae. Semper feugiat nibh sed pulvinar proin. Pharetra sit amet aliquam
      id. Faucibus et molestie ac feugiat. Id semper risus in hendrerit gravida
      rutrum.
    </p>
    <p class="mt-2">
      Tellus cras adipiscing enim eu turpis egestas pretium aenean. Ultrices in
      iaculis nunc sed augue lacus viverra. Elit scelerisque mauris pellentesque
      pulvinar. Urna duis convallis convallis tellus. Arcu risus quis varius
      quam quisque id diam vel. Egestas dui id ornare arcu odio ut sem nulla.
      Sodales ut etiam sit amet nisl purus in mollis nunc. Nibh sed pulvinar
      proin gravida. Viverra vitae congue eu consequat ac. Sed euismod nisi
      porta lorem. Eleifend mi in nulla posuere. Id venenatis a condimentum
      vitae sapien pellentesque habitant morbi tristique. Non nisi est sit amet
      facilisis magna etiam tempor orci. In cursus turpis massa tincidunt.
    </p>
    <p class="mt-2">
      Erat pellentesque adipiscing commodo elit at imperdiet dui. Hendrerit
      gravida rutrum quisque non tellus orci ac auctor. Facilisi cras fermentum
      odio eu feugiat pretium nibh ipsum. Velit laoreet id donec ultrices
      tincidunt arcu non sodales neque. Ac tortor vitae purus faucibus ornare.
      Adipiscing enim eu turpis egestas pretium aenean pharetra magna ac. In
      fermentum posuere urna nec tincidunt praesent semper feugiat nibh.
      Pellentesque eu tincidunt tortor aliquam nulla. Pharetra magna ac placerat
      vestibulum lectus mauris ultrices. Pharetra vel turpis nunc eget lorem.
      Vestibulum morbi blandit cursus risus at ultrices mi tempus. Id faucibus
      nisl tincidunt eget nullam non. Leo integer malesuada nunc vel risus
      commodo viverra maecenas accumsan. Sit amet nisl purus in mollis. Pretium
      fusce id velit ut. Id nibh tortor id aliquet lectus proin nibh nisl.
    </p>
  </div>
`;

const contentShort = html`
  <div class="">
    <p class="mt-2">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Eu consequat ac felis
      donec et.
    </p>
  </div>
`;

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

export const DialogDefault = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const DialogShortContent = {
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

export const DialogDark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
