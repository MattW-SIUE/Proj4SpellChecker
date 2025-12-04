// ---- Fetch Dictionary
fetch("dictionary.txt")
    .then(res => res.text())
    .then(text => {
        dictionary = text.split(/\r?\n/).filter(w => w.trim().length > 0);
    });


// ---- Penalty Rules
const vowels = new Set(["a", "e", "i", "o", "u"]);

function penalty(a, b) {
    if (a === b) return 0;
    if (a === "-" || b === "-") return 2;

    const aV = vowels.has(a);
    const bV = vowels.has(b);

    if (aV && bV) return 1;            // --- vowel-vowel mismatch
    if (!aV && !bV) return 1;          // --- consonant-consonant mismatch
    return 3;                          // --- vowel-consonant mismatch
}


// ---- Sequence Allignment (O(nm))
function alignmentCost(a, b) {
    let n = a.length;
    let m = b.length;

    let DP = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

    // ----  Base cases
    for (let i = 1; i <= n; i++) DP[i][0] = DP[i - 1][0] + 2;
    for (let j = 1; j <= m; j++) DP[0][j] = DP[0][j - 1] + 2;

    // ---- Fill DP table
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= m; j++) {
            const match = DP[i - 1][j - 1] + penalty(a[i - 1], b[j - 1]);
            const gapA = DP[i - 1][j] + 2;
            const gapB = DP[i][j - 1] + 2;
            DP[i][j] = Math.min(match, gapA, gapB);
        }
    }

    return DP[n][m];
}


// ---- Suggested words
function getSuggestions(word) {
    let scores = dictionary.map(w => ({
        word: w,
        score: alignmentCost(word, w)
    }));

    scores.sort((a, b) => a.score - b.score);

    return scores.slice(0, 10).map(s => s.word);
}


// ---- UI Logic
document.getElementById("checkBtn").onclick = () => {
    const word = document.getElementById("wordInput").value.trim().toLowerCase();
    const resultsDiv = document.getElementById("results");

    if (word.length === 0) {
        resultsDiv.textContent = "Enter a word.";
        return;
    }

    let suggestions = getSuggestions(word);

    resultsDiv.textContent = suggestions.join("\n");
};
