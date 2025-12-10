import axios from 'axios';

const LEETCODE_GRAPHQL_URL = 'https://leetcode.com/graphql';

// Query to get problem list (to map ID to Slug)
const PROBLEM_LIST_QUERY = `
  query problemsetQuestionList($categorySlug: String, $limit: Int, $skip: Int, $filters: QuestionListFilterInput) {
    problemsetQuestionList: questionList(
      categorySlug: $categorySlug
      limit: $limit
      skip: $skip
      filters: $filters
    ) {
      total: totalNum
      questions: data {
        acRate
        difficulty
        freqBar
        frontendQuestionId: questionFrontendId
        isFavor
        paidOnly: isPaidOnly
        status
        title
        titleSlug
        topicTags {
          name
          id
          slug
        }
        hasSolution
        hasVideoSolution
      }
    }
  }
`;

// Query to get specific problem details
const QUESTION_CONTENT_QUERY = `
  query questionContent($titleSlug: String!) {
    question(titleSlug: $titleSlug) {
      content
      mysqlSchemas
      dataSchemas
    }
  }
`;

const QUESTION_TITLE_QUERY = `
  query questionTitle($titleSlug: String!) {
    question(titleSlug: $titleSlug) {
      questionId
      questionFrontendId
      title
      titleSlug
      isPaidOnly
      difficulty
      likes
      dislikes
      categoryTitle
      topicTags {
        name
        slug
      }
      hints
    }
  }
`;

export const LeetCodeService = {
  // Map ID to Slug (Simplified: In a real app, we might cache the whole list or search)
  // For now, we'll try to search or just fetch a batch and find it.
  // Note: LeetCode doesn't have a direct "get by ID" public API, so we search.
  async getProblemById(id) {
    try {
      // We fetch a chunk of problems. This is inefficient for finding #1000, but works for demos.
      // Better approach: Use the 'search' query if available, or just ask user for name.
      // Let's try to fetch with a filter if possible, or just fetch the specific one if we knew the slug.
      // Fallback: We will just search for the number in the title/frontendId by fetching a larger list or using search.

      // Actually, let's use the search query which is more efficient
      const response = await axios.post(LEETCODE_GRAPHQL_URL, {
        query: `
          query problemsetQuestionList($categorySlug: String, $limit: Int, $skip: Int, $filters: QuestionListFilterInput) {
            problemsetQuestionList: questionList(
              categorySlug: $categorySlug
              limit: $limit
              skip: $skip
              filters: $filters
            ) {
              questions: data {
                frontendQuestionId: questionFrontendId
                title
                titleSlug
                difficulty
              }
            }
          }
        `,
        variables: {
          categorySlug: "",
          limit: 10,
          skip: 0,
          filters: { searchKeywords: id }
        }
      });

      const questions = response.data.data.problemsetQuestionList.questions;
      const match = questions.find(q => q.frontendQuestionId === id.toString());

      if (match) {
        return match;
      }
      return null;
    } catch (error) {
      console.error("Error fetching problem by ID:", error);
      return null;
    }
  },

  async getProblemDetails(titleSlug) {
    try {
      const response = await axios.post(LEETCODE_GRAPHQL_URL, {
        query: QUESTION_TITLE_QUERY,
        variables: { titleSlug }
      });
      // DEBUG LOGGING
      if (response.data.errors) {
        console.error("LeetCodeService GraphQL Errors:", response.data.errors);
        return null;
      }

      const question = response.data.data.question;
      if (!question) {
        console.error("LeetCodeService: Question data is null");
        return null;
      }

      console.log('[LeetCodeService] Content retrieved help:', question.content ? 'Matches Found' : 'Empty');
      return question;
    } catch (error) {
      console.error("Error fetching problem details:", error);
      return null;
    }
  }
};
