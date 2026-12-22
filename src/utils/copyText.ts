/** Copies through a hidden field, for where the Clipboard API is missing */
function copyWithSelection(text: string) {
    const field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.position = "fixed";
    field.style.opacity = "0";

    document.body.append(field);
    field.select();
    const isCopied = document.execCommand("copy");
    field.remove();

    return isCopied;
}

/** Resolves to whether the text made it to the clipboard */
export async function copyText(text: string) {
    // The Clipboard API only exists on https and localhost
    if (!navigator.clipboard) return copyWithSelection(text);

    await navigator.clipboard.writeText(text);
    return true;
}
