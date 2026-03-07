export const fetchSaveTest = {
    fetchPutTest: (id, test) => fetch(`http://localhost:3000/test/${id}/edit`, {
        method: "PUT",
        headers: { "Content-Type": "application/json;charset=utf-8" },
        body: JSON.stringify({
            id: id,
            test: test
        })
    }).then(loaded => loaded.json()),

    fetchPutServerTrueAnswerTest: (id, server_true_answer_test) => fetch(`http://localhost:3000/test/${id}/edit/true-answer`, {
        method: "PUT",
        headers: { "Content-Type": "application/json;charset=utf-8" },
        body: JSON.stringify({
            id: id,
            true_answer: server_true_answer_test
        })
    }).then(loaded => loaded.json())

}