// Keywords to look for
const KEYWORDS = {
    highValue: ['managed', 'led', 'launched', 'delivered', 'optimized', 'scaled', 'revenue', 'growth', 'kpi', 'roi'],
    tech: ['react', 'node', 'javascript', 'typescript', 'aws', 'docker', 'kubernetes', 'python', 'java', 'sql', 'nosql', 'api', 'graphql'],
    soft: ['communication', 'teamwork', 'leadership', 'agile', 'scrum', 'mentored']
};

export const analyzeResume = (text) => {
    const cleanText = text.toLowerCase();

    // 1. Scoring Logic
    let score = 0;
    const metrics = {
        keywordsFound: [],
        quantifiableMetrics: 0,
        bulletPoints: (text.match(/•|- /g) || []).length,
        wordCount: text.split(/\s+/).length
    };

    // Check keywords
    [...KEYWORDS.highValue, ...KEYWORDS.tech].forEach(kw => {
        if (cleanText.includes(kw)) {
            score += 3;
            metrics.keywordsFound.push(kw);
        }
    });

    // Check for numbers ($10k, 50%, etc)
    const numberMatches = text.match(/[\$£€]?\d+(?:[\.,]\d+)?[%kMK]?[+]?/g) || [];
    metrics.quantifiableMetrics = numberMatches.length;
    score += Math.min(metrics.quantifiableMetrics * 5, 30); // Max 30 pts for metrics

    // Length penalty/bonus
    if (metrics.wordCount > 300 && metrics.wordCount < 1000) score += 10;

    // Formatting bonus
    if (metrics.bulletPoints > 5) score += 10;

    // Cap score
    score = Math.min(Math.round(score), 98); // Nobody gets 100 realisitcally
    if (score < 20) score = 20;

    // 2. Determine Highlights
    // We'll return regex matches for highlighting in the UI
    // This is a simplified approach. In a real app we'd map string indices.

    return {
        score,
        metrics,
        status: score > 75 ? 'SHORTLISTED' : score > 50 ? 'MAYBE' : 'REJECTED',
        feedback: generateFeedback(metrics, score)
    };
};

const generateFeedback = (metrics, score) => {
    const issues = [];
    const strengths = [];

    if (metrics.quantifiableMetrics < 3) {
        issues.push("Lack of quantifiable results. Use more numbers (%, $, +).");
    } else {
        strengths.push("Good use of metrics to demonstrate impact.");
    }

    if (metrics.bulletPoints < 5) {
        issues.push("Text is dense. Use more bullet points for readability.");
    }

    if (metrics.keywordsFound.length < 5) {
        issues.push("Low keyword density. Add more relevant skills and action verbs.");
    } else {
        strengths.push("Strong keyword presence.");
    }

    return { issues, strengths };
};
