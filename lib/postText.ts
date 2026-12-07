// File added by Jess

// Shared text helpers for post previews, tag validation, and case-insensitive search.
const uppercaseLetters = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const spaces = " \t\n\r\f\v\u00a0";

export function copyText(text: string, start: number, end: number): string {
    let result = "";
    for (let index = start; index < end && index < text.length; index = index + 1){
        result += text[index];
    }
    return result;
}

export function trimText(text: string): string{
    let start = 0;
    let end = text.length;

    while (start < end && spaces.includes(text[start])){
        start = start + 1;
    }
    while (end > start && spaces.includes(text[end-1])){
        end = end - 1;
    }
    return copyText(text, start, end);
}

export function removeLeadingHash(text: string): string{
    return text.startsWith("#") ? copyText(text, 1, text.length): text;
}

export function lowercaseText(text: string): string {
    let result = "";
    for (const character of text){
        const index = uppercaseLetters.findIndex((letter) => letter === character);
        result += index === -1 ? character : lowercaseLetters[index];
    }
    return result;
}