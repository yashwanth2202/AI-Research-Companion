// Mock Serper (search) service.
// Replace with real API calls to Serper or another search service.
async function searchWeb(query) {
  // In production, call Serper API and return top results.
  return [
    { title: `Result 1 for ${query}`, url: 'https://example.com/1', snippet: 'Short snippet 1' },
    { title: `Result 2 for ${query}`, url: 'https://example.com/2', snippet: 'Short snippet 2' },
    { title: `Result 3 for ${query}`, url: 'https://example.com/3', snippet: 'Short snippet 3' }
  ];
}

module.exports = { searchWeb };
