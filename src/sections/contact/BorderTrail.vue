<!-- Two lines which leave the top of their parent in opposite directions,
     follow its border, and go away once they meet at the bottom. The parent has
     to be positioned, fully rounded, and have a border of 1px -->
<template>
    <span class="borderTrail" aria-hidden="true">
        <svg class="borderTrail__canvas">
            <rect class="borderTrail__line" />
            <rect class="borderTrail__line borderTrail__line--mirrored" />
        </svg>
    </span>
</template>

<style scoped>
.borderTrail {
    /* Covers the border of the parent too */
    position: absolute;
    inset: -1px;
    pointer-events: none;

    /* Lets the lines know the size of the parent, through the cq units */
    container-type: size;
}

.borderTrail__canvas {
    width: 100%;
    height: 100%;

    /* Keeps the glow from being cut off */
    overflow: visible;
    filter: drop-shadow(0 0 4px var(--acc-1));
}

.borderTrail__line {
    --stroke: 2px;
    --width: calc(100cqw - var(--stroke));
    --height: calc(100cqh - var(--stroke));

    /* Half of the border, from the middle of the top to the bottom's */
    --half: calc(var(--width) - var(--height) + var(--height) * pi / 2);
    --trail: calc(var(--half) / 4);
    /* A rect is drawn from the end of its top left corner, so this moves ahead
     * to the middle of the top */
    --start: calc((var(--height) - var(--width)) / 2);
    /* Hides the faint gap which shows between the lines where they touch */
    --overlap: 1px;

    /* Strokes are centered on the outline, so it's inset by half of one */
    x: calc(var(--stroke) / 2);
    y: calc(var(--stroke) / 2);
    width: var(--width);
    height: var(--height);
    rx: calc(var(--height) / 2);

    fill: none;
    stroke: var(--acc-1);
    stroke-width: var(--stroke);

    /* The delay gives the page time to finish scrolling */
    animation: meet 1.25s linear 0.3s both;
}

.borderTrail__line--mirrored {
    transform: scaleX(-1);
    transform-origin: center;
}

/* Each line comes out of the top, meets the other one at the bottom, and
 * shrinks into it. A dash and its gap add up to the whole border */
@keyframes meet {
    0% {
        stroke-dasharray: 0 calc(var(--half) * 2);
        stroke-dashoffset: calc(var(--start) + var(--overlap));
    }

    20% {
        stroke-dasharray: var(--trail) calc(var(--half) * 2 - var(--trail));
        stroke-dashoffset: calc(var(--start) + var(--overlap));
    }

    80% {
        stroke-dasharray: var(--trail) calc(var(--half) * 2 - var(--trail));
        stroke-dashoffset: calc(
            var(--start) - var(--half) + var(--trail) - var(--overlap)
        );
    }

    100% {
        stroke-dasharray: 0 calc(var(--half) * 2);
        stroke-dashoffset: calc(
            var(--start) - var(--half) - var(--overlap)
        );
    }
}

@keyframes fade {
    0%,
    100% {
        opacity: 0;
    }

    20%,
    80% {
        opacity: 1;
    }
}

@media (prefers-reduced-motion: reduce) {
    .borderTrail__line {
        animation-name: fade;
    }
}
</style>
