import axios from 'axios';

const LEETCODE_GRAPHQL_URL = 'https://leetcode.com/graphql';

async function debugProblem(id) {
    console.log(`Searching for problem ID: ${id}`);
    try {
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
                limit: 20,
                skip: 0,
                filters: { searchKeywords: id }
            }
        });

        const questions = response.data.data.problemsetQuestionList.questions;
        console.log(`Found ${questions.length} results:`);
        questions.forEach(q => {
            console.log(`- [${q.frontendQuestionId}] ${q.title} (${q.titleSlug})`);
        });

        const match = questions.find(q => q.frontendQuestionId === id.toString());
        if (match) {
            console.log("\nMATCH FOUND:", match);
        } else {
            console.log("\nNO EXACT MATCH FOUND");
        }

    } catch (error) {
        console.error("Error:", error.message);
        if (error.response) {
            console.error("Response data:", JSON.stringify(error.response.data, null, 2));
        }
    }
}

debugProblem("1");
