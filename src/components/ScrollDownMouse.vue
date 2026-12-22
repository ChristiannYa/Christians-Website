<template>
    <div class="w-full h-full flex-center">
        <div class="scrolldown">
            <div class="chevrons">
                <div class="chevrondown"></div>
                <div class="chevrondown"></div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.scrolldown {
    display: none; /* Hidden by default */
}

/* Only render if it supports hover */
@media (hover: hover) {
    .scrolldown {
        --sizeX: 20px;
        --sizeY: 33px;

        border: calc(var(--sizeX) / 10) solid var(--text1-op-full);
        border-radius: 50px;
        cursor: pointer;
        box-sizing: border-box;

        width: var(--sizeX);
        height: var(--sizeY);
        margin-left: var(sizeX / 2);
        margin-bottom: 16px;

        position: relative;
        display: block;
    }
}

.scrolldown::before {
    content: "";
    position: absolute;
    bottom: 24px;
    left: 50%;
    width: 3px;
    height: 4px;
    margin-left: -1.2px;
    background-color: var(--text1-op-full);
    border-radius: 999px;
    animation: scrolldown-anim 2000ms infinite;
    box-sizing: border-box;
}

@keyframes scrolldown-anim {
    0% {
        opacity: 0;
        height: 2px;
    }

    40% {
        opacity: 1;
        height: 6px;
    }

    80% {
        transform: translate(0, 20px);
        height: 6px;
        opacity: 0;
    }

    100% {
        height: 3px;
        opacity: 0;
    }
}

.chevrons {
    padding: 6px 0 0 0;
    margin-left: -2.8px;
    margin-top: 30px;
    width: 23px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.chevrondown {
    margin-top: -2px;
    position: relative;
    border: solid var(--text1-op-full);
    border-width: 0 2px 2px 0;
    display: inline-block;
    width: 6px;
    height: 6px;
    transform: rotate(45deg);
}

.chevrondown:nth-child(odd) {
    animation: pulse54012 1000ms ease infinite alternate;
}

.chevrondown:nth-child(even) {
    animation: pulse54012 1000ms ease infinite alternate 500ms;
}

@keyframes pulse54012 {
    from {
        opacity: 0;
    }

    to {
        opacity: 0.5;
    }
}
</style>
