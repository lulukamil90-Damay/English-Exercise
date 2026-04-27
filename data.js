const quizData = {
    "E": {
        topic: "Descriptive Text",
        story: "My name is John. I have a pet dog named Max. Max is a golden retriever. He has soft, golden fur and big brown eyes. He loves to play fetch in the park and is very friendly to everyone he meets. Max is also very smart and knows how to sit and shake hands.",
        questions: [
            {
                id: 1,
                type: "MCQ",
                question: "What kind of pet does John have?",
                options: ["A cat", "A bird", "A golden retriever", "A rabbit"],
                correct: 2,
                explanation: "The text clearly states that John has a pet dog named Max, which is a golden retriever."
            },
            {
                id: 2,
                type: "MCQ",
                question: "What color are Max's eyes?",
                options: ["Blue", "Green", "Black", "Brown"],
                correct: 3,
                explanation: "The text mentions that Max has 'big brown eyes'."
            },
            {
                id: 3,
                type: "TF",
                question: "Max is not friendly to strangers.",
                options: ["True", "False"],
                correct: 1,
                explanation: "The text says he is 'very friendly to everyone he meets', so the statement is False."
            },
            {
                id: 4,
                type: "MCQ",
                question: "Which trick does Max know?",
                options: ["Roll over", "Play dead", "Sit and shake hands", "Fetch a newspaper"],
                correct: 2,
                explanation: "The last sentence says Max 'knows how to sit and shake hands'."
            },
            {
                id: 5,
                type: "TF",
                question: "Max loves playing fetch in the park.",
                options: ["True", "False"],
                correct: 0,
                explanation: "The text explicitly states 'He loves to play fetch in the park'."
            }
        ]
    },
    "F": {
        topic: "Analytical Exposition",
        story: "Reading books is one of the best habits a person can develop. Firstly, reading improves focus and concentration. When you read a book, your attention is focused on the story, unlike when reading short internet articles. Secondly, reading enhances your vocabulary and comprehension skills by exposing you to new words in context. Finally, it provides mental stimulation, which can slow the progress of Alzheimer’s and Dementia. Therefore, everyone should dedicate at least 30 minutes a day to reading.",
        questions: [
            {
                id: 1,
                type: "MCQ",
                question: "What is the main purpose of the text?",
                options: ["To tell a story about reading", "To persuade the reader that reading is a good habit", "To explain how to read a book", "To describe a specific book"],
                correct: 1,
                explanation: "The text is an analytical exposition designed to persuade readers of the benefits of reading."
            },
            {
                id: 2,
                type: "MCQ",
                question: "According to the text, what is the first benefit of reading?",
                options: ["It makes you sleep better", "It improves focus and concentration", "It helps you lose weight", "It saves money"],
                correct: 1,
                explanation: "The text says: 'Firstly, reading improves focus and concentration.'"
            },
            {
                id: 3,
                type: "TF",
                question: "Reading can help slow the progress of Alzheimer’s.",
                options: ["True", "False"],
                correct: 0,
                explanation: "The text states that mental stimulation from reading 'can slow the progress of Alzheimer’s and Dementia'."
            },
            {
                id: 4,
                type: "MCQ",
                question: "How long does the author suggest dedicating to reading each day?",
                options: ["10 minutes", "1 hour", "30 minutes", "2 hours"],
                correct: 2,
                explanation: "The conclusion suggests that 'everyone should dedicate at least 30 minutes a day to reading'."
            },
            {
                id: 5,
                type: "TF",
                question: "Reading short internet articles improves focus as much as reading a book.",
                options: ["True", "False"],
                correct: 1,
                explanation: "The text contrasts reading a book with reading short internet articles, implying books require and build more focus."
            }
        ]
    }
};
