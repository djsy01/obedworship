import { ref } from 'vue';

export function formatTime(seconds: number) {
  const total = Math.floor(seconds);
  const minutes = Math.floor(total / 60);
  const remainder = String(total % 60).padStart(2, '0');
  return `${minutes}:${remainder}`;
}

export function useAudioPlayer() {
  const audio = ref<HTMLAudioElement | null>(null);
  const playing = ref(false);
  const current = ref(0);
  const duration = ref(0);

  function syncTime() {
    const element = audio.value;
    if (!element) return;
    current.value = element.currentTime;
    duration.value = Number.isFinite(element.duration) ? element.duration : 0;
  }

  function syncPlayback() {
    const element = audio.value;
    playing.value = Boolean(element && !element.paused && !element.ended);
  }

  async function toggle() {
    const element = audio.value;
    if (!element) return;
    if (!element.paused) {
      element.pause();
      return;
    }
    try {
      await element.play();
    } catch {
      syncPlayback();
      return;
    }
  }

  function seek(event: Event) {
    const slider = event.currentTarget;
    const element = audio.value;
    if (!(slider instanceof HTMLInputElement) || !element || !duration.value) return;
    element.currentTime = slider.valueAsNumber;
    syncTime();
  }

  return { audio, playing, current, duration, toggle, seek, syncTime, syncPlayback };
}
