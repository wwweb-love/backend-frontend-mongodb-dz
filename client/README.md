db {
test: [
    { id, question: ?, [...] },
    { id, question: ?, [...] },
    { id, question: ?, [...] }
]}

localstorage: { date_start_test, count_all_question, count_true_question }





const initialState = {
    test: [
        {
            id: null,
            question: null,
            answer_options: [
                {
                    id: null,
                    title: "Кто такой Юрий Гагарин?"
                },
                {
                    id: null,
                    title: "Кто такой Юрий Гагарин?"
                }
            ]
        }
    ]
}

question: "Кто такой Юрий?", answer_options: ["Космонавт", "Строитель", "Водитель", "Писатель"]