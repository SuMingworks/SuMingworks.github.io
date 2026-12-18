// FusedCapture — bounded PCM transport owned by the fused playback service.
class FusedCapture extends AudioWorkletProcessor {
  constructor({processorOptions}) {
    super();
    Object.assign(this, processorOptions);
    this.size = 0;
    this.chunk = null;
    if (this.continuous) {
      this.session = null;
      this.port.onmessage = ({data}) => {
        this.workerPort?.close();
        this.workerPort = data.workerPort ?? null;
        this.inFlight = 0;
        this.limit = data.limit ?? 0;
        if (this.workerPort) {
          const port = this.workerPort;
          port.onmessage = () => { if (port === this.workerPort) this.inFlight--; };
        }
        this.session = data.session;
        this.contextStart = data.contextStart;
        this.nextSample = null;
        this.chunk = null;
        this.size = 0;
      };
    }
  }
  process([input]) {
    if (this.continuous && this.session === null) return true;
    const first = Math.max(0, this.contextStart - currentFrame);
    const inputLength = input?.[0]?.length ?? 0;
    const end = this.continuous ? inputLength : Math.min(inputLength,
      this.contextStart + this.length - currentFrame);
    if (this.continuous && first < end) {
      const startSample = currentFrame + first;
      if (this.nextSample !== null && (startSample !== this.nextSample ||
          this.channelCount !== input.length)) {
        this.chunk = null;
        this.size = 0;
        this.port.postMessage({type: 'gap', session: this.session});
        if (this.workerPort) {
          this.session = null;
          return true;
        }
      }
      this.nextSample = currentFrame + end;
      this.channelCount = input.length;
    }
    for (let i = first; i < end;) {
      if (!this.chunk) {
        this.chunkStart = this.continuous ? currentFrame + i
          : this.start + currentFrame + i - this.contextStart;
        this.chunk = input.map(() => new Float32Array(512));
      }
      const count = Math.min(end - i, 512 - this.size);
      for (let c = 0; c < input.length; c++)
        this.chunk[c].set(input[c].subarray(i, i + count), this.size);
      this.size += count;
      i += count;
      if (this.size === 512 || (!this.continuous && this.start + this.length === this.chunkStart + this.size)) {
        const channels = this.chunk.map((ch) => ch.subarray(0, this.size));
        if (this.workerPort && this.inFlight >= this.limit) {
          this.port.postMessage({type: 'gap', session: this.session});
          this.session = null;
          this.chunk = null;
          this.size = 0;
          return true;
        }
        if (this.workerPort) this.inFlight++;
        (this.workerPort ?? this.port).postMessage({type: 'pcm', session: this.session,
          start: this.chunkStart, channels}, channels.map((ch) => ch.buffer));
        this.chunk = null;
        this.size = 0;
      }
    }
    return true;
  }
}
registerProcessor('fused-capture', FusedCapture);
