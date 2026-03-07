export const fetchLocalTrueAnswerTest = (test_id, local_true_answer_test) =>
    fetch("http://localhost:3000/compare_local_true_answer_test_on_server", {
        method: "POST",
        headers: {
            "Content-Type": "application/json;charset=utf-8"
        },
        body: JSON.stringify({
            id_test: test_id,
            answer_test: local_true_answer_test
        })
    })
        .then((loaded) => loaded.json())
