// Mock LLM service. Replace with calls to OpenAI/Gemini.
async function summarizeArticle(article) {
  // Return a mock summary and key takeaways.
  return {
    title: article.title,
    url: article.url,
    summary: `This is a concise summary of: ${article.title}. Snippet: ${article.snippet}`,
    takeaways: [
      'Key takeaway A',
      'Key takeaway B',
      'Key takeaway C'
    ]
  };
}

async function compareSummaries(summaries) {
  // Simple comparison mock.
  return {
    similarities: ['Both mention core concept X'],
    differences: ['Source A emphasizes Y while Source B emphasizes Z'],
    insights: ['Combine technique X+Y for improved results']
  };
}

module.exports = { summarizeArticle, compareSummaries };
