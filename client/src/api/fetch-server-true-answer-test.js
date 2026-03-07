export const fetchServerTrueAnswerTest = (id) => fetch(`http://localhost:3000/server_true_answer_test/${id}`).then(loaded => loaded.json())
