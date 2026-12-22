import { onMounted, onUnmounted } from "vue";

// Listens for as long as the calling component is mounted
export function useEventListener<K extends keyof WindowEventMap>(
    target: Window,
    event: K,
    handler: (e: WindowEventMap[K]) => void,
): void;
export function useEventListener<K extends keyof MediaQueryListEventMap>(
    target: MediaQueryList,
    event: K,
    handler: (e: MediaQueryListEventMap[K]) => void,
): void;
export function useEventListener(
    target: EventTarget,
    event: string,
    handler: EventListener,
) {
    onMounted(() => target.addEventListener(event, handler));
    onUnmounted(() => target.removeEventListener(event, handler));
}
