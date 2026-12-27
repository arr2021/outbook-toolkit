export function formatTest({ format, sample }) {
  return resolve => {
    const mediaOfflineContext = new OfflineAudioContext(2, 44100 * 40, 44100);
    const mediaContext = new AudioContext();
    fetch(sample)
      .then(response => response.arrayBuffer())
      .then(rawBuffer => mediaContext.decodeAudioData(rawBuffer))
      .then(decodedBuffer => {
        const source = new AudioBufferSourceNode(mediaOfflineContext, {
          buffer: decodedBuffer
        });
        source.connect(mediaOfflineContext.destination);
        return source.start();
      })
      .then(() => mediaOfflineContext.startRendering())
      .then(renderedBuffer => {
        const mediaItem = new AudioBufferSourceNode(mediaContext, {
          buffer: renderedBuffer
        });
        mediaItem.connect(mediaContext.destination);
        mediaItem.onended = () => mediaContext.close();
        mediaItem.start();
        resolve({
          [`${format}`]: {
            ok: true,
            error: null
          }
        });
      })
      .catch(err => {
        console.error(`Error: ${err}`);
        mediaContext.close();
        resolve({
          [`${format}`]: {
            ok: false,
            error: err
          }
        });
      });
  };
}
