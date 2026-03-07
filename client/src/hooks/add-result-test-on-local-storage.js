export const addResultTestOnLocalStorage = (loaded) => {

    const listTestHistory = JSON.parse(sessionStorage.getItem("list_test_history")) || [];
    sessionStorage.setItem('list_test_history', JSON.stringify([
        ...listTestHistory,
        {
            test_id: loaded.test_id,
            date_start_test: loaded.date,
            count_all_question: loaded.countTrue + loaded.countFalse,
            count_true_question: loaded.countTrue
        }]))
}